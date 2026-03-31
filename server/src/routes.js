import express from "express";
import authRoutes from "./routes/authRoutes.js";
import shipmentRoutes from "./routes/shipmentRoutes.js";
import receiverRoutes from "./routes/receiverRoutes.js";
import tripRoutes from "./routes/tripRoutes.js";
import iotRoutes from "./routes/iotRoutes.js";
import maintenanceRoutes from "./routes/maintenanceRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import blockchainRoutes from "./routes/blockchainRoutes.js";
import vehicleRoutes from "./routes/vehicleRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import alertRoutes from "./routes/alertRoutes.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/shipments", shipmentRoutes);
router.use("/receiver", receiverRoutes);
router.use("/trips", tripRoutes);
router.use("/iot", iotRoutes);
router.use("/maintenance", maintenanceRoutes);
router.use("/analytics", analyticsRoutes);
router.use("/api/blockchain", blockchainRoutes);
router.use("/vehicles", vehicleRoutes);
router.use("/notifications", notificationRoutes);
router.use("/alerts", alertRoutes);

export default router;
