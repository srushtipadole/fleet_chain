import mongoose from "mongoose";

const receiverSchema = new mongoose.Schema(
  {
    shipment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shipment",
    },
    name: String,
    email: String,
    phone: String,
    token: String,
    expiresAt: Date,
    confirmedAt: Date,
  },
  { timestamps: true },
);

export default mongoose.model("Receiver", receiverSchema);
