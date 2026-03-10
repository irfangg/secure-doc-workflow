import { Document } from "../models/Document.js";
import { saveFile } from "../storage/localStorageService.js";
import { startWorkflow } from "./workflowService.js";
import { WorkflowTemplate } from "../models/WorkflowTemplate.js";

export async function uploadDocument(userId, file, title) {
  const stored = await saveFile(file);

  const document = await Document.create({
    title,
    filename: stored.filename,
    originalName: file.originalname,
    path: stored.path,
    owner: userId,
    status: "SUBMITTED",
  });

  const template = await WorkflowTemplate.findOne();

  if (template) {
    await startWorkflow(document._id, template._id);
  }

  return document;
}
