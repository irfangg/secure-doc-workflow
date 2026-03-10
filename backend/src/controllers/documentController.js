import { uploadDocument } from "../services/documentService.js";

export async function upload(req, res) {
  try {
    const userId = req.user.userId;

    const file = req.file;

    const { title } = req.body;

    if (!file) {
      return res.status(400).json({
        error: "No file uploaded"
      });
    }

    const document = await uploadDocument(userId, file, title || req.file?.originalname);

    res.json({
      message: "Document uploaded",
      document
    });
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
}