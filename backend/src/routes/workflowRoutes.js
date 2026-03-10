import express from "express";

import { approveDocument, startWorkflow } from "../controllers/workflowController.js";

import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/start", startWorkflow);

router.post("/approve/:instanceId", authenticate, approveDocument);

export default router;
