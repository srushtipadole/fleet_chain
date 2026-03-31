import Trip from "../models/tripModel.js";
import Telemetry from "../models/telemetryModel.js";
import Alert from "../models/alertModel.js";

export const getTripStats = async (req, res) => {
  const totalTrips = await Trip.countDocuments();
  const activeTrips = await Trip.countDocuments({ status: "STARTED" });
  const completedTrips = await Trip.countDocuments({ status: "ENDED" });

  res.json({
    totalTrips,
    activeTrips,
    completedTrips,
  });
};

export const getAlertStats = async (req, res) => {
  const totalAlerts = await Alert.countDocuments();
  const unresolvedAlerts = await Alert.countDocuments({ resolved: false });

  res.json({
    totalAlerts,
    unresolvedAlerts,
  });
};

export const getVehicleTelemetryHistory = async (req, res) => {
  const { vehicleId } = req.params;

  const history = await Telemetry.find({ vehicle: vehicleId })
    .sort({ createdAt: -1 })
    .limit(50);

  res.json(history);
};

export const getTripSummary = async (req, res) => {
  const trip = await Trip.findById(req.params.tripId)
    .populate("driver")
    .populate("shipment");

  if (!trip) {
    return res.status(404).json({ message: "Trip not found" });
  }

  const duration =
    trip.endedAt && trip.startedAt
      ? (trip.endedAt - trip.startedAt) / 1000 // seconds
      : null;

  res.json({
    tripId: trip._id,
    driver: trip.driver,
    shipment: trip.shipment,
    status: trip.status,
    totalDistanceMeters: trip.totalDistance,
    durationSeconds: duration,
  });
};
