import mongoose from "mongoose";

const alertSchema = new mongoose.Schema(
  {
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
    },
    trip: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Trip",
    },
    type: {
      type: String,
      enum: [
        "HIGH_TEMP",
        "LOW_FUEL",
        "ROUTE_DEVIATION",
        "PREDICTIVE_MAINTENANCE",
      ],
    },
    message: String,
    resolved: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Alert", alertSchema);
