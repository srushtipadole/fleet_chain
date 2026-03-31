import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema(
  {
    vehicleNumber: {
      type: String,
      required: true,
    },

    deviceKey: {
      type: String,
      required: true,
      unique: true,
    },

    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    status: {
      type: String,
      enum: ["AVAILABLE", "IN_TRIP", "MAINTENANCE"],
      default: "AVAILABLE",
    },

    type: {
      type: String,
      default: "TRUCK",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Vehicle", vehicleSchema);
