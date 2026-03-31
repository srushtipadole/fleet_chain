import mongoose from "mongoose";

const shipmentSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    material: String,
    quantity: String,
    pickupAddress: String,
    deliveryAddress: String,
    geofence: {
      centerLat: Number,
      centerLng: Number,
      radius: Number,
    },
    status: {
      type: String,
      enum: ["CREATED", "ASSIGNED", "IN_TRANSIT", "DELIVERED"],
      default: "CREATED",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Shipment", shipmentSchema);
