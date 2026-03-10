import { WorkflowInstance } from "../models/WorkflowInstance.js";
import { Approval } from "../models/Approval.js";
import { WorkflowTemplate } from "../models/WorkflowTemplate.js";

export async function approveDocument(req, res) {
  try {
    const { instanceId } = req.params;
    const { action, comment } = req.body;
    const userId = req.user.userId;

    const validActions = ["APPROVED", "REJECTED"];
    if (!validActions.includes(action)) {
      return res.status(400).json({ error: "Invalid action type" });
    }

    const instance = await WorkflowInstance.findById(instanceId);
    if (!instance) {
      return res.status(404).json({ error: "Workflow instance not found" });
    }

    if (instance.status !== "IN_PROGRESS") {
      return res.status(400).json({ error: "Workflow already completed" });
    }

    const template = await WorkflowTemplate.findById(instance.template);
    if (!template) {
      return res.status(404).json({ error: "Workflow template not found" });
    }

    const existingApproval = await Approval.findOne({
      document: instance.document,
      step: instance.currentStep,
      user: userId,
    });

    if (existingApproval) {
      return res.status(400).json({ error: "You already acted on this step" });
    }

    // Record the approval/rejection
    await Approval.create({
      document: instance.document,
      user: userId,
      action,
      comment,
      step: instance.currentStep,
    });

    // Update workflow instance
    if (action === "APPROVED") {
      if (instance.currentStep >= template.steps.length) {
        instance.status = "APPROVED";
      } else {
        instance.currentStep += 1;
      }
    } else if (action === "REJECTED") {
      instance.status = "REJECTED";
    }

    await instance.save();

    res.json({
      message: action === "REJECTED" ? "Workflow rejected" : "Action recorded",
      workflow: instance,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}

export async function startWorkflow(req, res) {
  try {
    const { templateId, documentId } = req.body;

    const template = await WorkflowTemplate.findById(templateId);

    if (!template) {
      return res.status(404).json({
        error: "Workflow template not found",
      });
    }

    const instance = await WorkflowInstance.create({
      template: templateId,
      document: documentId,
      currentStep: 1,
      status: "IN_PROGRESS",
    });

    res.status(201).json({
      message: "Workflow started",
      workflow: instance,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
}
