import { WorkflowInstance } from "../models/WorkflowInstance.js";
import { WorkflowTemplate } from "../models/WorkflowTemplate.js";

export async function startWorkflow(documentId, templateId) {
  const instance = await WorkflowInstance.create({
    document: documentId,
    template: templateId,
    currentStep: 1
  });

  return instance;
}