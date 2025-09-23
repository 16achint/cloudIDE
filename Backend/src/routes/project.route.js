import express from "express";
import { createProject, deleteProject, getAllProjects, startProject } from "../controllers/project.controller.js";
import { body } from "express-validator";
import { authenticateToken } from "../middleware/auth.middleware.js";
const router = express.Router();

router.post(
    "/create",
    body("replId").notEmpty().withMessage("Repl ID is required"),
    body("language").notEmpty().withMessage("Language is required"),
    authenticateToken,
    createProject
);

router.delete(
    "/delete",
    body("replId").notEmpty().withMessage("Repl ID is required"),
    authenticateToken,
    deleteProject
);
router.get("/get-projects", authenticateToken, getAllProjects);

router.post("/start", body("replId").notEmpty().withMessage("Repl ID is required"), startProject);

export default router;
