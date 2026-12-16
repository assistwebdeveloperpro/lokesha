import { apiFetch } from "../apiClient";

export type AdminLoginPayload = {
  email: string;
};

export type AdminLoginResponse = {
  message: string;
  otp_expires_in: number;
  email?: string;
};

export type AdminVerifyOtpPayload = {
  email: string;
  otp: string;
};

export type AdminVerifyOtpResponse = {
  token: string;
  name: string;
};

export type AdminMeResponse = {
  admin: {
    id: string;
    name: string;
    email: string;
    created_at: string;
    updated_at: string;
  };
};

export function adminLogin(payload: AdminLoginPayload) {
  return apiFetch<AdminLoginResponse>("/master/auth/login", {
    method: "POST",
    body: payload,
  });
}

export function adminVerifyOtp(payload: AdminVerifyOtpPayload) {
  return apiFetch<AdminVerifyOtpResponse>("/master/auth/verify-otp", {
    method: "POST",
    body: payload,
  });
}

export function getAdminMe(token: string) {
  return apiFetch<AdminMeResponse>("/master/auth/me", {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });
}
