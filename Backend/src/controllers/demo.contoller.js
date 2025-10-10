import { validationResult } from "express-validator";
import { orchestrate } from "../services/orchestrator.service.js";

const startDemoProject = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const { replId } = req.body;
    console.log("Starting demo project with Repl ID:", replId);
    try {
        const response = await orchestrate(replId);
        if (!response) {
            return res.status(500).send("Error starting project");
        }
        res.status(200).json({ message: `Project with Repl ID ${replId} started successfully` });
    } catch (error) {
        console.error("Error starting project:", error);
        res.status(500).send("Error starting project");
    }
};

export { startDemoProject };
