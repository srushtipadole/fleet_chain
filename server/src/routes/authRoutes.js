import express from "express";
import {
  login,
  acceptInvite,
  sendInvite,
  forgotPassword,
  resetPassword,
} from "../controllers/authController.js";

import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.post("/login", login);
router.post("/accept-invite", acceptInvite);
router.post("/forgot-password", forgotPassword);

router.post("/reset-password", resetPassword);
//  Admin only
router.post("/invite", authMiddleware, roleMiddleware("ADMIN"), sendInvite);

export default router;
