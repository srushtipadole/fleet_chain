import mongoose from "mongoose";

const maintenanceSchema = new mongoose.Schema(
  {
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
    },
    alert: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Alert",
    },
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    status: {
      type: String,
      enum: ["CREATED", "ASSIGNED", "COMPLETED"],
      default: "CREATED",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Maintenance", maintenanceSchema);
