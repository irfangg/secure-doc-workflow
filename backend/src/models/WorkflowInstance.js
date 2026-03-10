import mongoose from "mongoose";

const workflowInstanceSchema = new mongoose.Schema(
  {
    document: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Document",
      required: true
    },

    template: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WorkflowTemplate",
      required: true
    },

    currentStep: {
      type: Number,
      default: 1
    },

    status: {
      type: String,
      enum: ["IN_PROGRESS", "APPROVED", "REJECTED"],
      default: "IN_PROGRESS"
    }
  },
  { timestamps: true }
);

export const WorkflowInstance = mongoose.model(
  "WorkflowInstance",
  workflowInstanceSchema
);