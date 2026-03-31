import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";
import {
  createShipment,
  getShipment,
  getShipments,
} from "../controllers/shipmentController.js";

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN", "SENDER"),
  createShipment,
);

router.get(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN", "SENDER"),
  getShipments,
);

router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN", "SENDER", "DRIVER"),
  getShipment,
);

export default router;
