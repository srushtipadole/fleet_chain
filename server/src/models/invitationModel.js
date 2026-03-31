import mongoose from "mongoose";

const invitationSchema = new mongoose.Schema(
  {
    email: String,
    role: String,
    token: String,
    expiresAt: Date,
    used: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.model("Invitation", invitationSchema);
