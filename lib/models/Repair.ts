import mongoose from "mongoose";

const RepairSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      default: "",
    },

    brand: {
      type: String,
      required: true,
    },

    model: {
      type: String,
      required: true,
    },

    problem: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    preferredDate: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["Pending", "In Progress", "Completed"],
      default: "Pending",
    },

    // ======================
    // Invoice Fields
    // ======================

    repairCost: {
      type: Number,
      default: 0,
    },

    gst: {
      type: Number,
      default: 18,
    },

    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Repair ||
  mongoose.model("Repair", RepairSchema);