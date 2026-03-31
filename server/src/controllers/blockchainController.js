import crypto from "crypto";
import Shipment from "../models/shipmentModel.js";
import { verifyShipmentHash } from "../services/blockchainService.js";

export const verifyShipment = async (req, res) => {
  try {
    const shipment = await Shipment.findById(req.params.shipmentId);

    if (!shipment) {
      return res.status(404).json({ message: "Shipment not found" });
    }

    const localHash = crypto
      .createHash("sha256")
      .update(JSON.stringify(shipment))
      .digest("hex");

    const isValid = await verifyShipmentHash(
      shipment._id.toString(),
      localHash,
    );

    if (!isValid) {
      await createNotification({
        userId: shipment.sender,
        title: "Blockchain Alert",
        message: "Shipment data tampering detected",
        type: "BLOCKCHAIN_VERIFICATION_FAILED",
        io,
      });
    }

    res.json({
      shipmentId: shipment._id,
      blockchainVerified: isValid,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
