import fs from "fs";
import path, { dirname } from "path";
import yaml from "yaml";
import { fileURLToPath } from "url";
import { KubeConfig, AppsV1Api, CoreV1Api, NetworkingV1Api } from "@kubernetes/client-node";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Initialize Kubernetes client
const kubeconfig = new KubeConfig();
kubeconfig.loadFromDefault();
const appsV1Api = kubeconfig.makeApiClient(AppsV1Api);
const coreV1Api = kubeconfig.makeApiClient(CoreV1Api);
const networkingV1Api = kubeconfig.makeApiClient(NetworkingV1Api);

// Read & parse YAML with `service_name` replaced by replId
const readAndParseKubeYaml = (filePath, replId) => {
    const fileContent = fs.readFileSync(filePath, "utf8");

    const docs = yaml
        .parseAllDocuments(fileContent)
        .map((doc) => {
            let docString = doc.toString();
            const regex = new RegExp(`service_name`, "g");
            docString = docString.replace(regex, replId);
            return yaml.parse(docString);
        })
        .filter((doc) => doc && doc.kind && doc.metadata && doc.metadata.name);

    return docs;
};

// Check if a Kubernetes resource already exists
const resourceExists = async (kind, name, namespace) => {
    try {
        if (!name || !namespace) {
            return false;
        }

        const trimmedName = name.trim();
        if (trimmedName.length === 0) {
            return false;
        }

        const nameStr = String(trimmedName);
        const namespaceStr = String(namespace);

        switch (kind) {
            case "Deployment":
                await appsV1Api.readNamespacedDeployment(nameStr, namespaceStr, {});
                return true;
            case "Service":
                await coreV1Api.readNamespacedService(nameStr, namespaceStr, {});
                return true;
            case "Ingress":
                await networkingV1Api.readNamespacedIngress(nameStr, namespaceStr, {});
                return true;
            default:
                return false;
        }
    } catch (error) {
        if (error.response?.statusCode === 404) {
            return false;
        }
        throw error;
    }
};

// Main orchestrator function
const orchestrate = async (replId) => {
    const namespace = "default";

    try {
        const kubeManifests = readAndParseKubeYaml(path.join(__dirname, "../service.yaml"), replId);

        // Check if all resources already exist
        let allResourcesExist = true;
        for (const manifest of kubeManifests) {
            if (!manifest || !manifest.kind || !manifest.metadata || !manifest.metadata.name) {
                allResourcesExist = false;
                break;
            }

            const exists = await resourceExists(manifest.kind, manifest.metadata.name, namespace);
            if (!exists) {
                allResourcesExist = false;
                break;
            }
        }

        if (allResourcesExist) {
            return { message: "Resources already exist", replId, status: "existing" };
        }

        // Create missing resources
        for (const manifest of kubeManifests) {
            if (!manifest || !manifest.kind || !manifest.metadata || !manifest.metadata.name) {
                console.error("Skipping invalid manifest:", manifest);
                continue;
            }

            const exists = await resourceExists(manifest.kind, manifest.metadata.name, namespace);
            if (exists) {
                continue;
            }

            try {
                switch (manifest.kind) {
                    case "Deployment":
                        await appsV1Api.createNamespacedDeployment(namespace, manifest, {});
                        break;
                    case "Service":
                        await coreV1Api.createNamespacedService(namespace, manifest, {});
                        break;
                    case "Ingress":
                        await networkingV1Api.createNamespacedIngress(namespace, manifest, {});
                        break;
                    default:
                        console.log(`Unknown resource kind: ${manifest.kind}, skipping creation`);
                }
            } catch (createError) {
                console.error(`Failed to create ${manifest.kind}: ${manifest.metadata.name}`, createError.message);
                throw createError;
            }
        }

        return { message: "Resources created successfully", replId, status: "created" };
    } catch (error) {
        console.error("Failed to create resources", error);
        return { message: "Failed to create resources", error };
    }
};

export { orchestrate };
