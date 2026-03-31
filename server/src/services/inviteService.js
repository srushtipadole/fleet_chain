import crypto from "crypto";
import Invitation from "../models/invitationModel.js";

export const createInvite = async (email, role) => {
  const token = crypto.randomBytes(32).toString("hex");

  return Invitation.create({
    email,
    role,
    token,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
  });
};
