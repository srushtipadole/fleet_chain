import { apiClient } from "@/lib/apiClient";

// LOGIN
export const loginUser = (formData) =>
  apiClient("/login", {
    method: "POST",
    body: formData,
  });

// ACCEPT INVITE
export const acceptInvite = (data) =>
  apiClient("/accept-invite", {
    method: "POST",
    body: data,
  });

// SEND INVITE
export const sendInvite = (data) =>
  apiClient("/invite", {
    method: "POST",
    body: data,
  });

// FORGOT PASSWORD
export const forgotPassword = (email) =>
  apiClient("/forgot-password", {
    method: "POST",
    body: { email },
  });

// RESET PASSWORD
export const resetPassword = (data) =>
  apiClient("/reset-password", {
    method: "POST",
    body: data,
  });
