import express from "express";
import { getWorkflowHistory } from "../controllers/workflowHistoryController.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/history/:documentId", authenticate, getWorkflowHistory);

export default router;
