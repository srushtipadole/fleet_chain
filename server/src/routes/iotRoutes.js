import express from "express";
import { receiveTelemetry } from "../controllers/iotController.js";
import rateLimit from "express-rate-limit";

const router = express.Router();
const iotLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 min
  max: 60, // max 60 requests per min per device/IP
});

router.post("/data", iotLimiter, receiveTelemetry);

export default router;
