import crypto from "crypto";
import Shipment from "../models/shipmentModel.js";
import Receiver from "../models/receiverModel.js";
import { createNotification } from "../services/notificationService.js";
import { storeShipmentHash } from "../services/blockchainService.js";
import User from "../models/userModel.js";

export const createShipment = async (req, res) => {
  const {
    material,
    quantity,
    pickupAddress,
    deliveryAddress,
    receiverName,
    receiverEmail,
    receiverPhone,
  } = req.body;

  const io = req.app.get("io");

  const shipment = await Shipment.create({
    sender: req.user.id,
    material,
    quantity,
    pickupAddress,
    deliveryAddress,
  });
  const admin = await User.findOne({ role: "ADMIN" });
  const adminId = admin ? admin._id : null;

  await createNotification({
    userId: adminId,
    title: "New Shipment Created",
    message: `Shipment ${shipment._id} created`,
    type: "SHIPMENT_CREATED",
    io,
  });

  //  Store hash on blockchain
  const hash = crypto
    .createHash("sha256")
    .update(JSON.stringify(shipment))
    .digest("hex");

  await storeShipmentHash(shipment._id.toString(), hash);

  const token = crypto.randomBytes(24).toString("hex");

  await Receiver.create({
    shipment: shipment._id,
    name: receiverName,
    email: receiverEmail,
    phone: receiverPhone,
    token,
    expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
  });

  res.json({
    message: "Shipment created",
    shipmentId: shipment._id,
    receiverTrackingLink: `/receiver/track/${shipment._id}?token=${token}`,
  });
};

export const getShipments = async (req, res) => {
  try {
    const shipments = await Shipment.find()
      .populate("sender", "username email")
      .sort({ createdAt: -1 });

    res.json(shipments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getShipment = async (req, res) => {
  try {
    const shipment = await Shipment.findById(req.params.id).populate(
      "sender",
      "username email",
    );

    if (!shipment) {
      return res.status(404).json({ message: "Shipment not found" });
    }

    res.json(shipment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
