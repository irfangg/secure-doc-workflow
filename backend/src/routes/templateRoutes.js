import express from "express";
import {
  createTemplate,
  createWorkflowTemplate,
  getTemplates,
} from "../controllers/workflowTemplateController.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authenticate, createTemplate);
router.get("/", authenticate, getTemplates);
router.post("/", authenticate, createWorkflowTemplate);


export default router;
