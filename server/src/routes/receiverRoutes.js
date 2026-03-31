import express from "express";
import receiverTokenMiddleware from "../middlewares/receiverTokenMiddleware.js";
import {
  trackShipment,
  confirmDelivery,
} from "../controllers/receiverController.js";

const router = express.Router();

router.get("/track/:shipmentId", receiverTokenMiddleware, trackShipment);

router.post("/confirm/:shipmentId", receiverTokenMiddleware, confirmDelivery);

export default router;
