import mongoose from "mongoose";

const documentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    filename: String,

    path: String,
    originalName: String, // original user file name

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    status: {
      type: String,
      enum: [
        "DRAFT",
        "SUBMITTED",
        "UNDER_REVIEW",
        "APPROVED",
        "REJECTED",
        "ARCHIVED",
      ],
      default: "DRAFT",
    },

    version: {
      type: Number,
      default: 1,
    },

    metadata: {
      type: Object,
    },
  },
  { timestamps: true },
);

export const Document = mongoose.model("Document", documentSchema);