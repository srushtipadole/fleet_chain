import transporter from "../config/mailConfig.js";
import Notification from "../models/notificationModel.js";

export const sendInviteEmail = async (to, inviteLink, role) => {
  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to,
    subject: "You're invited to FleetChain",
    html: `
      <h2>FleetChain Invitation</h2>
      <p>You are invited as <b>${role}</b></p>
      <p>Click below to activate your account:</p>
      <a href="${inviteLink}" target="_blank">${inviteLink}</a>
      <p>This link expires in 24 hours.</p>
    `,
  });
};

export const createNotification = async ({
  userId,
  title,
  message,
  type,
  io,
}) => {
  const notification = await Notification.create({
    user: userId,
    title,
    message,
    type,
  });

  // Real-time emit to that user
  io.to(userId.toString()).emit("new_notification", notification);

  return notification;
};
