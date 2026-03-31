import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";

import { resolveAlert, getAlerts } from "../controllers/alertController.js";

const router = express.Router();

router.get("/", authMiddleware, roleMiddleware("ADMIN"), getAlerts);

router.patch(
  "/:id/resolve",
  authMiddleware,
  roleMiddleware("ADMIN"),
  resolveAlert,
);

export default router;
