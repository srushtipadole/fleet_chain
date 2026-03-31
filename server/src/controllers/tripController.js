import Shipment from "../models/shipmentModel.js";
import Trip from "../models/tripModel.js";
import User from "../models/userModel.js";
import { storeShipmentHash } from "../services/blockchainService.js";
import { createNotification } from "../services/notificationService.js";
import crypto from "crypto";

export const assignDriver = async (req, res) => {
  const { shipmentId } = req.params;
  const { driverId } = req.body;
  const io = req.app.get("io");
  const shipment = await Shipment.findById(shipmentId);
  if (!shipment) {
    return res.status(404).json({ message: "Shipment not found" });
  }

  const driver = await User.findById(driverId);
  if (!driver || driver.role !== "DRIVER") {
    return res.status(400).json({ message: "Invalid driver" });
  }

  await createNotification({
    userId: driver._id,
    title: "Trip Assigned",
    message: `You have been assigned to shipment ${shipment._id}`,
    type: "DRIVER_ASSIGNED",
    io,
  });

  // Store assignment proof on blockchain
  const assignmentHash = crypto
    .createHash("sha256")
    .update(`${shipment._id}-${driver._id}`)
    .digest("hex");

  await storeShipmentHash(shipment._id.toString(), assignmentHash);

  const trip = await Trip.create({
    shipment: shipment._id,
    driver: driver._id,
  });

  shipment.status = "ASSIGNED";
  await shipment.save();

  res.json({
    message: "Driver assigned",
    tripId: trip._id,
  });
};
