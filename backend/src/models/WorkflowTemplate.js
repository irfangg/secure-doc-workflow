import mongoose from "mongoose";

const stepSchema = new mongoose.Schema({
  stepNumber: {
    type: Number,
    required: true,
  },

  role: {
    type: String,
    enum: ["STAFF", "HOD", "ADMIN"],
    required: true,
  },

  name: {
    type: String,
    required: true,
  },
});

const workflowTemplateSchema = new mongoose.Schema({
  name: String,

  documentType: String,

  steps: [stepSchema]
});

export const WorkflowTemplate = mongoose.model(
  "WorkflowTemplate",
  workflowTemplateSchema
);