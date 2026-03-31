import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";

import {
  createVehicle,
  getVehicles,
  getVehicle,
  assignDriver,
  removeDriver,
  assignDriverToVehicle,
} from "../controllers/vehicleController.js";

const router = express.Router();

// Admin creates vehicle
router.post("/", authMiddleware, roleMiddleware("ADMIN"), createVehicle);

// Admin view vehicles
router.get("/", authMiddleware, roleMiddleware("ADMIN"), getVehicles);

// Admin view vehicle
router.get("/:id", authMiddleware, roleMiddleware("ADMIN"), getVehicle);

// Assign driver
router.patch(
  "/:id/driver",
  authMiddleware,
  roleMiddleware("ADMIN"),
  assignDriver,
);

// Remove driver
router.patch(
  "/:id/remove-driver",
  authMiddleware,
  roleMiddleware("ADMIN"),
  removeDriver,
);

router.patch(
  "/assign-driver/:vehicleId",
  authMiddleware,
  roleMiddleware("ADMIN"),
  assignDriverToVehicle,
);

export default router;
