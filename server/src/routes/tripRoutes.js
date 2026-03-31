import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";
import { assignDriver } from "../controllers/tripController.js";
import {
  getMyTrip,
  startTrip,
  endTrip,
} from "../controllers/driverController.js";

const router = express.Router();

// Admin assigns driver
router.post(
  "/assign/:shipmentId",
  authMiddleware,
  roleMiddleware("ADMIN"),
  assignDriver,
);

// Driver APIs
router.get("/my", authMiddleware, roleMiddleware("DRIVER"), getMyTrip);

router.post(
  "/start/:tripId",
  authMiddleware,
  roleMiddleware("DRIVER"),
  startTrip,
);

router.post("/end/:tripId", authMiddleware, roleMiddleware("DRIVER"), endTrip);

export default router;
