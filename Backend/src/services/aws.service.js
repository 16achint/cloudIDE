import dotenv from "dotenv";
dotenv.config();
import AWS from "aws-sdk";
const { S3 } = AWS;

// Initialize the S3 client
const s3 = new S3({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    endpoint: process.env.S3_ENDPOINT,
});

// export async function copyS3Folder(sourcePrefix, destinationPrefix, continuationToken, copiedFiles = []) {
//     try {
//         const listParams = {
//             Bucket: process.env.S3_BUCKET || "",
//             Prefix: sourcePrefix,
//             ContinuationToken: continuationToken,
//         };

//         const listedObjects = await s3.listObjectsV2(listParams).promise();
//         if (!listedObjects.Contents || listedObjects.Contents.length === 0) {
//             return { success: true, copiedFiles };
//         }

//         // Copy all objects in parallel
//         await Promise.all(
//             listedObjects.Contents.map(async (object) => {
//                 if (!object.Key) return;

//                 const destinationKey = object.Key.replace(sourcePrefix, destinationPrefix);

//                 const copyParams = {
//                     Bucket: process.env.S3_BUCKET || "",
//                     CopySource: `${process.env.S3_BUCKET}/${object.Key}`,
//                     Key: destinationKey,
//                 };

//                 await s3.copyObject(copyParams).promise();

//                 copiedFiles.push({
//                     from: object.Key,
//                     to: destinationKey,
//                 });
//             })
//         );

//         // If truncated, keep going
//         if (listedObjects.IsTruncated) {
//             return await copyS3Folder(
//                 sourcePrefix,
//                 destinationPrefix,
//                 listedObjects.NextContinuationToken,
//                 copiedFiles
//             );
//         }

//         // Done
//         return { success: true, copiedFiles };
//     } catch (error) {
//         console.error("Error copying folder:", error);
//         return { success: false, error: error.message };
//     }
// }

// Function to save content to S3 at a given key/path

export async function copyS3Folder(sourcePrefix, destinationPrefix) {
    const copiedFiles = [];

    let continuationToken = undefined;
    let hasMore = true;

    try {
        while (hasMore) {
            const params = {
                Bucket: process.env.S3_BUCKET || "",
                Prefix: sourcePrefix,
                ContinuationToken: continuationToken,
            };

            const data = await s3.listObjectsV2(params).promise();

            // If no objects found, break out
            if (!data.Contents || data.Contents.length === 0) {
                break;
            }

            for (const object of data.Contents) {
                if (!object.Key) continue;

                const destinationKey = object.Key.replace(sourcePrefix, destinationPrefix);

                const copyParams = {
                    Bucket: process.env.S3_BUCKET || "",
                    CopySource: `${process.env.S3_BUCKET}/${object.Key}`,
                    Key: destinationKey,
                };

                await s3.copyObject(copyParams).promise();

                copiedFiles.push({
                    from: object.Key,
                    to: destinationKey,
                });
            }

            // See if there are more to fetch
            if (data.IsTruncated && data.NextContinuationToken) {
                continuationToken = data.NextContinuationToken;
                hasMore = true;
            } else {
                hasMore = false;
            }
        }

        return { success: true, copiedFiles };
    } catch (error) {
        console.error("Error copying folder:", error);
        return { success: false, error: error.message };
    }
}

export async function deleteS3Folder(prefix) {
    try {
        const listParams = {
            Bucket: process.env.S3_BUCKET || "",
            Prefix: prefix,
        };

        const listedObjects = await s3.listObjectsV2(listParams).promise();
        if (!listedObjects.Contents || listedObjects.Contents.length === 0) {
            return { success: true };
        }

        const deleteParams = {
            Bucket: process.env.S3_BUCKET || "",
            Delete: { Objects: [] },
        };

        listedObjects.Contents.forEach(({ Key }) => {
            if (Key) {
                deleteParams.Delete.Objects.push({ Key });
            }
        });

        await s3.deleteObjects(deleteParams).promise();

        // If truncated, keep going
        if (listedObjects.IsTruncated) {
            return await deleteS3Folder(prefix);
        }

        return { success: true };
    } catch (error) {
        console.error("Error deleting folder:", error);
        return { success: false, error: error.message };
    }
}

export const saveToS3 = async (key, filePath, content) => {
    const params = {
        Bucket: process.env.S3_BUCKET || "",
        Key: `${key}${filePath}`,
        Body: content,
    };

    await s3.putObject(params).promise();
};
