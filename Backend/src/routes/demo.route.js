import express from "express";
import { startDemoProject } from "../controllers/demo.contoller.js";
import { body } from "express-validator";
const router = express.Router();

router.post("/start", body("replId").notEmpty().withMessage("Repl ID is required"), startDemoProject);

export default router;
