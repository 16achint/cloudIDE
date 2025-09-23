import { copyS3Folder, deleteS3Folder } from "../services/aws.service.js";
import projectModel from "../models/project.model.js";
import { validationResult } from "express-validator";
import { orchestrate } from "../services/orchestrator.service.js";

const createProject = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const { replId, language } = req.body;
    console.log("Creating project with replId:", replId, "and language:", language);
    try {
        const isProjectExists = await projectModel.findOne({ replId: replId });
        if (isProjectExists) {
            return res.status(400).send("Project with same Repl ID already exists");
        }
        console.log("check point 1");
        const response = await copyS3Folder(`repl/base/${language}`, `repl/code/${replId}`);
        if (!response) {
            return res.status(500).send(response);
        }
        console.log("check point 2");
        const newProject = await projectModel.create({ replId, language, owner: req.user.id });

        if (!newProject) {
            await deleteS3Folder(`repl/code/${replId}`);
            return res.status(500).send("Error creating project");
        }

        res.status(201).json({ message: "Project created successfully", project: newProject });
    } catch (error) {
        console.error("Error creating project:", error);
        return res.status(500).send("Error creating project");
    }
};

const getAllProjects = async (req, res) => {
    try {
        const userId = req.user.id;
        const projects = await projectModel.find({ owner: userId });
        res.status(200).send(projects);
    } catch (error) {
        res.status(500).send("Error fetching projects");
    }
};

const deleteProject = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const userId = req.user.id;
    const { replId } = req.body;
    const project = await projectModel.findOne({ replId: req.body.replId, owner: userId });
    if (!project) {
        return res.status(404).send("Project not found");
    }
    const response = await deleteS3Folder(`repl/code/${replId}`);
    if (!response) {
        return res.status(500).send("Error deleting project files from storage");
    }
    const dbResponse = await projectModel.deleteOne({ replId: replId, owner: userId });
    if (dbResponse.deletedCount === 0) {
        return res.status(500).send("Error deleting project from database");
    }

    res.status(200).json({ message: "Project deleted successfully" });
};

const startProject = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const { replId } = req.body;
    try {
        const project = await projectModel.findOne({ replId: replId });
        if (!project) {
            return res.status(404).send("Project not found");
        }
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

export { createProject, getAllProjects, deleteProject, startProject };
