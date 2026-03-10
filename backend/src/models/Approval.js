import mongoose from "mongoose";

const approvalSchema = new mongoose.Schema(
  {
    document: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Document"
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    action: {
      type: String,
      enum: ["APPROVED", "REJECTED", "CHANGES_REQUESTED"]
    },

    comment: String,

    step: Number
  },
  { timestamps: true }
);

export const Approval = mongoose.model("Approval", approvalSchema);