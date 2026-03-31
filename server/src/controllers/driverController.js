import Trip from "../models/tripModel.js";
import { createNotification } from "../services/notificationService.js";

export const getMyTrip = async (req, res) => {
  const trip = await Trip.findOne({
    driver: req.user.id,
    status: { $ne: "ENDED" },
  }).populate("shipment");

  if (!trip) {
    return res.json({ message: "No active trip" });
  }

  res.json(trip);
};

export const startTrip = async (req, res) => {
  const trip = await Trip.findOne({
    _id: req.params.tripId,
    driver: req.user.id,
  });

  const io = req.app.get("io");

  await createNotification({
    userId: trip.shipment.sender,
    title: "Trip Started",
    message: `Shipment ${trip.shipment} is now in transit`,
    type: "TRIP_STARTED",
    io,
  });

  if (!trip) {
    return res.status(404).json({ message: "Trip not found" });
  }

  if (trip.status !== "CREATED") {
    return res.status(400).json({ message: "Trip already started" });
  }

  trip.status = "STARTED";
  trip.startedAt = new Date();
  await trip.save();

  res.json({ message: "Trip started" });
};

export const endTrip = async (req, res) => {
  const trip = await Trip.findOne({
    _id: req.params.tripId,
    driver: req.user.id,
  });

  const io = req.app.get("io");
  await createNotification({
    userId: trip.shipment.sender,
    title: "Trip Completed",
    message: `Shipment ${trip.shipment} has reached destination`,
    type: "TRIP_COMPLETED",
    io,
  });
  if (!trip) {
    return res.status(404).json({ message: "Trip not found" });
  }

  if (trip.status !== "STARTED") {
    return res.status(400).json({ message: "Trip not started" });
  }

  trip.status = "ENDED";
  trip.endedAt = new Date();
  await trip.save();

  res.json({ message: "Trip ended" });
};
