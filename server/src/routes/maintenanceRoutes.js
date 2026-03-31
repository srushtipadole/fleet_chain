import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";
import {
  getAllMaintenance,
  assignVendor,
} from "../controllers/maintenanceController.js";

const router = express.Router();

router.get("/", authMiddleware, roleMiddleware("ADMIN"), getAllMaintenance);

router.post(
  "/assign/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  assignVendor,
);

export default router;
