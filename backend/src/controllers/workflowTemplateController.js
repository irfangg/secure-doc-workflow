import { WorkflowTemplate } from "../models/WorkflowTemplate.js";

export async function createTemplate(req, res) {
  try {
    const { name, steps } = req.body;

    if (!name || !steps || steps.length === 0) {
      return res.status(400).json({
        error: "Template name and steps are required",
      });
    }

    const template = await WorkflowTemplate.create({
      name,
      steps,
    });

    res.status(201).json({
      message: "Template created",
      template,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
}

export async function getTemplates(req, res) {
  try {
    const templates = await WorkflowTemplate.find();

    res.json(templates);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
}

export const createWorkflowTemplate = async (req, res) => {
  try {
    const template = await WorkflowTemplate.create({
      name: req.body.name,
      steps: req.body.steps,
    });

    res.json(template);
  } catch (error) {
    res.status(500).json({
      error: "Failed to create template",
    });
  }
};
