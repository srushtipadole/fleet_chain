import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";
import {
  getTripStats,
  getAlertStats,
  getVehicleTelemetryHistory,
  getTripSummary,
} from "../controllers/analyticsController.js";

const router = express.Router();

router.get("/trips", authMiddleware, roleMiddleware("ADMIN"), getTripStats);

router.get("/alerts", authMiddleware, roleMiddleware("ADMIN"), getAlertStats);

router.get(
  "/telemetry/:vehicleId",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getVehicleTelemetryHistory,
);

router.get(
  "/trip-summary/:tripId",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getTripSummary,
);

export default router;
