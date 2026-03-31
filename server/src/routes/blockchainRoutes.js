import express from "express";
import { verifyShipment } from "../controllers/blockchainController.js";

const router = express.Router();

router.get("/verify/:shipmentId", verifyShipment);

export default router;
