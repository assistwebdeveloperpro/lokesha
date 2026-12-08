import { apiFetch } from "../apiClient";

export type Role =
  | "buyer_owner_tenant"
  | "agent"
  | "builder"
  | "lokesha_staff";

export type SignupPayload = {
  role: Role;
  name: string;
  agency_name?: string;
  company_name?: string;
  email: string;
  mobile_number: string;
  agreed_to_terms: boolean;
};

export type SignupResponse = {
  message: string;
  user: {
    id: string;
    role: Role;
    name: string;
    email: string;
    mobile_number: string;
    created_at: string;
    updated_at: string;
  };
};

export type LoginPayload = {
  mobile_number: string;
};

export type LoginResponse = {
  message: string;
  otp_expires_in: number;
  email?: string;
  otp?: string;
};

export type ConnectSellerPayload = {
  name: string;
  email: string;
  mobile_number: string;
  agreed_to_terms: boolean;
};

export type VerifyOtpPayload = {
  mobile_number: string;
  otp: string;
};

export type VerifyOtpResponse = {
  token: string;
  role: Role;
  name: string;
};

export type SendMobileOtpPayload = {
  mobile_number: string;
};

export type SendMobileOtpResponse = LoginResponse & {
  is_registered: boolean;
};

export type VerifyMobileOtpResponse =
  | ({ is_new_user: false } & VerifyOtpResponse)
  | { is_new_user: true; registration_token: string };

export type RegisterWithOtpPayload = {
  registration_token: string;
  name: string;
  email: string;
  agreed_to_terms: boolean;
};

export type MeResponse = {
  user: {
    id: string;
    role: Role;
    name: string;
    email: string;
    mobile_number: string;
    created_at: string;
    updated_at: string;
  };
};

export function signup(payload: SignupPayload) {
  return apiFetch<SignupResponse>("/user/auth/signup", {
    method: "POST",
    body: payload,
  });
}

export function login(payload: LoginPayload) {
  return apiFetch<LoginResponse>("/user/auth/login", {
    method: "POST",
    body: payload,
  });
}

export function connectSeller(payload: ConnectSellerPayload) {
  return apiFetch<LoginResponse>("/user/auth/connect-seller", {
    method: "POST",
    body: payload,
  });
}

export function verifyOtp(payload: VerifyOtpPayload) {
  return apiFetch<VerifyOtpResponse>("/user/auth/verify-otp", {
    method: "POST",
    body: payload,
  });
}

export function sendMobileOtp(payload: SendMobileOtpPayload) {
  return apiFetch<SendMobileOtpResponse>("/user/auth/otp/send", {
    method: "POST",
    body: payload,
  });
}

export function verifyMobileOtp(payload: VerifyOtpPayload) {
  return apiFetch<VerifyMobileOtpResponse>("/user/auth/otp/verify", {
    method: "POST",
    body: payload,
  });
}

export function registerWithOtp(payload: RegisterWithOtpPayload) {
  return apiFetch<VerifyOtpResponse>("/user/auth/otp/register", {
    method: "POST",
    body: payload,
  });
}

export function getMe(token: string) {
  return apiFetch<MeResponse>("/user/auth/me", {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });
}
