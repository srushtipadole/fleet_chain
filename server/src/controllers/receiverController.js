import Shipment from "../models/shipmentModel.js";
import { createNotification } from "../services/notificationService.js";

export const trackShipment = async (req, res) => {
  const shipment = await Shipment.findById(req.params.shipmentId);

  if (!shipment) {
    return res.status(404).json({ message: "Shipment not found" });
  }

  res.json({
    shipment,
    receiver: req.receiver,
  });
};

export const confirmDelivery = async (req, res) => {
  const shipment = await Shipment.findById(req.params.shipmentId);

  if (!shipment) {
    return res.status(404).json({ message: "Shipment not found" });
  }

  if (shipment.status === "DELIVERED") {
    return res.status(400).json({ message: "Already delivered" });
  }

  const io = req.app.get("io");

  await createNotification({
    userId: shipment.sender,
    title: "Delivery Confirmed",
    message: `Shipment ${shipment._id} delivered successfully`,
    type: "DELIVERY_CONFIRMED",
    io,
  });

  shipment.status = "DELIVERED";
  await shipment.save();

  req.receiver.confirmedAt = new Date();
  await req.receiver.save();

  res.json({ message: "Delivery confirmed" });
};
