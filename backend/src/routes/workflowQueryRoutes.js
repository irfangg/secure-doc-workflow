import express from "express";
import { getPendingApprovals } from "../controllers/workflowQueryController.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/pending", authenticate, getPendingApprovals);

export default router;
