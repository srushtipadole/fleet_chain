import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import Invitation from "../models/invitationModel.js";
import { createInvite } from "../services/inviteService.js";
import {
  createNotification,
  sendInviteEmail,
} from "../services/notificationService.js";

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE },
  );

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "strict",
  });

  res.json({
    message: "Login successful",
    role: user.role,
  });
};

export const acceptInvite = async (req, res) => {
  const { token, username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password required" });
  }

  const invite = await Invitation.findOne({ token, used: false });
  if (!invite || invite.expiresAt < new Date()) {
    return res.status(400).json({ message: "Invalid or expired invite" });
  }

  // Ensure username is unique
  const existingUser = await User.findOne({ username });
  if (existingUser) {
    return res.status(400).json({ message: "Username already taken" });
  }

  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({
    username,
    email: invite.email,
    password: hashed,
    role: invite.role,
    status: "ACTIVE",
  });

  invite.used = true;
  await invite.save();

  // Auto-login
  const jwtToken = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE },
  );

  res.cookie("token", jwtToken, {
    httpOnly: true,
    sameSite: "strict",
  });

  res.json({
    message: "Account created successfully",
    redirectUrl: `${process.env.FRONTEND_URL}/dashboard`,
  });
};

export const sendInvite = async (req, res) => {
  const { email, role } = req.body;

  if (!email || !role) {
    return res.status(400).json({ message: "Email and role required" });
  }

  const allowedRoles = ["SENDER", "DRIVER", "VENDOR"];
  if (!allowedRoles.includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }

  const invite = await createInvite(email, role);

  const inviteLink = `${process.env.FRONTEND_URL}/accept-invite?token=${invite.token}`;

  const io = req.app.get("io");

  await createNotification({
    userId: req.user.id,
    title: "Invitation Sent",
    message: `Invite sent to ${email}`,
    type: "INVITE_SENT",
    io,
  });

  await sendInviteEmail(email, inviteLink, role);

  res.json({
    message: "Invitation sent successfully",
  });
};

export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const resetToken = crypto.randomBytes(32).toString("hex");

  const hashedToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  user.resetPasswordToken = hashedToken;

  user.resetPasswordExpire = Date.now() + 15 * 60 * 1000; // 15 minutes

  await user.save();

  const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

  await sendInviteEmail(user.email, resetUrl, "Reset your password");

  res.json({
    message: "Password reset link sent to email",
  });
};

export const resetPassword = async (req, res) => {
  const { token, password } = req.body;

  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({ message: "Invalid or expired token" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  user.password = hashedPassword;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;

  await user.save();

  res.json({
    message: "Password reset successful",
  });
};
