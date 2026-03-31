import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";

import {
  getNotifications,
  markNotificationsRead,
} from "../controllers/notificationController.js";

const router = express.Router();

router.get("/", authMiddleware, getNotifications);

router.patch("/read", authMiddleware, markNotificationsRead);

export default router;
