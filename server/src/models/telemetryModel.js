import mongoose from "mongoose";

const telemetrySchema = new mongoose.Schema(
  {
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true,
    },
    trip: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Trip",
    },
    latitude: Number,
    longitude: Number,
    temperature: Number,
    fuelLevel: Number,
  },
  { timestamps: true },
);

export default mongoose.model("Telemetry", telemetrySchema);
