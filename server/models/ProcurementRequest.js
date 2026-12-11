
import mongoose from "mongoose";

const procurementRequestSchema = new mongoose.Schema(
  {
    requestNumber: {
      type: String,
      unique: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true,
      trim: true
    },

    quantity: {
      type: Number,
      required: true,
      min: 1
    },

    unit: {
      type: String,
      required: true,
      trim: true
    },

    estimatedBudget: {
      type: Number,
      required: true,
      min: 0
    },

    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "medium"
    },

    requiredBy: {
      type: Date,
      required: true
    },

    status: {
      type: String,
      enum: [
        "draft",
        "pending_approval",
        "approved",
        "rejected",
        "rfq_sent",
        "completed"
      ],
      default: "draft"
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true
  }
);

const ProcurementRequest = mongoose.model(
  "ProcurementRequest",
  procurementRequestSchema
);

export default ProcurementRequest;
