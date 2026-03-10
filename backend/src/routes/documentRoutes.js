import express from "express";

import { upload } from "../controllers/documentController.js";
import { authenticate } from "../middlewares/authMiddleware.js";
import { upload as multerUpload } from "../config/multer.js";

const router = express.Router();

router.post(
  "/upload",
  authenticate,
  multerUpload.single("file"),
  upload
);

export default router;