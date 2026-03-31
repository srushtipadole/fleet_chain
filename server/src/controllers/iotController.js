import Vehicle from "../models/vehicleModel.js";
import Trip from "../models/tripModel.js";
import Telemetry from "../models/telemetryModel.js";
import Alert from "../models/alertModel.js";
import Maintenance from "../models/maintenanceModel.js";
import Shipment from "../models/shipmentModel.js";
import { createNotification } from "../services/notificationService.js";

//  Haversine Distance Formula
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371000; // meters
  const toRad = (value) => (value * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};

export const receiveTelemetry = async (req, res) => {
  try {
    const { deviceKey, latitude, longitude, temperature, fuelLevel } = req.body;

    // Validate required fields
    if (!deviceKey) {
      return res.status(400).json({ message: "Device key required" });
    }

    if (latitude === undefined || longitude === undefined) {
      return res
        .status(400)
        .json({ message: "Latitude and longitude required" });
    }

    // Validate vehicle
    const vehicle = await Vehicle.findOne({ deviceKey });
    if (!vehicle) {
      return res.status(401).json({ message: "Invalid device key" });
    }

    //  Find active trip
    const trip = await Trip.findOne({
      driver: vehicle.driver,
      status: "STARTED",
    });

    if (!trip) {
      return res.status(400).json({ message: "No active trip" });
    }

    //  Save telemetry
    const telemetry = await Telemetry.create({
      vehicle: vehicle._id,
      trip: trip._id,
      latitude,
      longitude,
      temperature,
      fuelLevel,
    });

    //  Incremental Distance Calculation
    const lastTelemetry = await Telemetry.findOne({
      trip: trip._id,
      _id: { $ne: telemetry._id },
    }).sort({ createdAt: -1 });

    if (lastTelemetry) {
      const distanceTravelled = calculateDistance(
        lastTelemetry.latitude,
        lastTelemetry.longitude,
        latitude,
        longitude,
      );

      trip.totalDistance += distanceTravelled;
      await trip.save();
    }

    //  HIGH TEMP ALERT
    if (temperature !== undefined && temperature > 50) {
      const alert = await Alert.create({
        vehicle: vehicle._id,
        trip: trip._id,
        type: "HIGH_TEMP",
        message: "Temperature exceeded safe limit",
      });

      const io = req.app.get("io");

      await createNotification({
        userId: trip.driver,
        title: "High Temperature Alert",
        message: "Vehicle temperature exceeded safe limit",
        type: "HIGH_TEMP_ALERT",
        io,
      });

      await Maintenance.create({
        vehicle: vehicle._id,
        alert: alert._id,
      });
    }

    //  LOW FUEL ALERT
    if (fuelLevel !== undefined && fuelLevel < 10) {
      const alert = await Alert.create({
        vehicle: vehicle._id,
        trip: trip._id,
        type: "LOW_FUEL",
        message: "Fuel level critically low",
      });

      const io = req.app.get("io");

      await createNotification({
        userId: trip.driver,
        title: "Low Fuel Alert",
        message: "Vehicle fuel level critically low",
        type: "LOW_FUEL_ALERT",
        io,
      });
      await Maintenance.create({
        vehicle: vehicle._id,
        alert: alert._id,
      });
    }

    //  GEOFENCE CHECK
    const shipment = await Shipment.findById(trip.shipment);

    if (
      shipment?.geofence?.centerLat &&
      shipment?.geofence?.centerLng &&
      shipment?.geofence?.radius
    ) {
      const distanceFromCenter = calculateDistance(
        latitude,
        longitude,
        shipment.geofence.centerLat,
        shipment.geofence.centerLng,
      );

      if (distanceFromCenter > shipment.geofence.radius) {
        const alert = await Alert.create({
          vehicle: vehicle._id,
          trip: trip._id,
          type: "ROUTE_DEVIATION",
          message: "Vehicle left allowed geofence area",
        });

        const io = req.app.get("io");

        await createNotification({
          userId: trip.driver,
          title: "Route Deviation",
          message: "Vehicle left the assigned route",
          type: "ROUTE_DEVIATION",
          io,
        });

        await Maintenance.create({
          vehicle: vehicle._id,
          alert: alert._id,
        });
      }
    }

    //  PREDICTIVE MAINTENANCE LOGIC

    // Check last 5 telemetry temperature average
    const recentTelemetry = await Telemetry.find({
      trip: trip._id,
    })
      .sort({ createdAt: -1 })
      .limit(5);

    if (recentTelemetry.length === 5) {
      const avgTemp =
        recentTelemetry.reduce((sum, t) => sum + (t.temperature || 0), 0) / 5;

      if (avgTemp > 45) {
        const alert = await Alert.create({
          vehicle: vehicle._id,
          trip: trip._id,
          type: "PREDICTIVE_MAINTENANCE",
          message: "Rising temperature trend detected",
        });

        const io = req.app.get("io");

        await createNotification({
          userId: trip.driver,
          title: "Maintenance Warning",
          message: "Vehicle requires maintenance check",
          type: "PREDICTIVE_MAINTENANCE",
          io,
        });

        await Maintenance.create({
          vehicle: vehicle._id,
          alert: alert._id,
        });
      }
    }

    // Distance threshold (example: 100km)
    if (trip.totalDistance > 100000) {
      const alert = await Alert.create({
        vehicle: vehicle._id,
        trip: trip._id,
        type: "PREDICTIVE_MAINTENANCE",
        message: "Vehicle exceeded recommended trip distance",
      });

      await Maintenance.create({
        vehicle: vehicle._id,
        alert: alert._id,
      });
    }

    //  Real-time emit
    const io = req.app.get("io");

    io.emit("telemetry_update", {
      vehicleId: vehicle._id,
      tripId: trip._id,
      latitude,
      longitude,
      temperature,
      fuelLevel,
      totalDistanceMeters: trip.totalDistance,
      timestamp: telemetry.createdAt,
    });

    res.json({ message: "Telemetry received successfully" });
  } catch (error) {
    console.error("Telemetry error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
