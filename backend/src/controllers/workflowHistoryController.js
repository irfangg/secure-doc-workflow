import { Approval } from "../models/Approval.js";
import { WorkflowInstance } from "../models/WorkflowInstance.js";
import { Document } from "../models/Document.js";
import { User } from "../models/User.js";

export async function getWorkflowHistory(req, res) {
  try {
    const { documentId } = req.params;

    const document = await Document.findById(documentId);

    if (!document) {
      return res.status(404).json({
        error: "Document not found",
      });
    }

    const instance = await WorkflowInstance.findOne({
      document: documentId,
    });

    const approvals = await Approval.find({
      document: documentId,
    })
      .populate("user", "name email")
      .sort({ step: 1 });

    res.json({
      document: document.filename,
      workflowStatus: instance?.status || "NOT_STARTED",
      history: approvals,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
}
