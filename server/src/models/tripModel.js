import mongoose from "mongoose";

const tripSchema = new mongoose.Schema(
  {
    shipment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shipment",
      required: true,
    },
    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
    },
    status: {
      type: String,
      enum: ["CREATED", "STARTED", "ENDED"],
      default: "CREATED",
    },
    startedAt: Date,
    endedAt: Date,
    totalDistance: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Trip", tripSchema);
