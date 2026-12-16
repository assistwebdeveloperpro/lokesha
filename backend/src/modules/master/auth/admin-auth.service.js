const repository = require("./admin-auth.repository");
const { generateOtp, getOtpExpiry, OTP_EXPIRY_SECONDS } = require("../../../utils/otp");
const {
  sendOtpEmail,
  OTP_SENT_MESSAGE,
  OTP_SEND_FAILED_MESSAGE,
} = require("../../../utils/otp-email");
const { signToken } = require("../../../utils/jwt");
const { AppError } = require("../../user/auth/auth.service");

const NOT_REGISTERED_MESSAGE = "This email id is not registered with an admin account. Please check your email id and try again.";

async function login({ email }) {
  const admin = await repository.findAdminByEmail(email);

  if (!admin) {
    throw new AppError(NOT_REGISTERED_MESSAGE, 404);
  }

  const otpCode = generateOtp();
  const otpExpiresAt = getOtpExpiry();
  await repository.setOtp(email, otpCode, otpExpiresAt);

  try {
    await sendOtpEmail({ to: admin.email, name: admin.name, otpCode });
  } catch (error) {
    console.error("Admin OTP email failed:", error);
    throw new AppError(OTP_SEND_FAILED_MESSAGE, 502);
  }

  return {
    message: OTP_SENT_MESSAGE,
    otp_expires_in: OTP_EXPIRY_SECONDS,
    email: admin.email,
  };
}

async function verifyOtp({ email, otp }) {
  const admin = await repository.getAdminAndOtp(email);

  const isExpired =
    !admin || !admin.otp_expires_at || new Date(admin.otp_expires_at) < new Date();

  if (!admin || !admin.otp_code || admin.otp_code !== otp || isExpired) {
    throw new AppError("Invalid or expired OTP", 400);
  }

  await repository.clearOtp(admin.id);

  const token = signToken({ id: admin.id, role: "admin", type: "admin" });

  return { token, name: admin.name };
}

async function getMe(adminId) {
  const admin = await repository.findAdminById(adminId);

  if (!admin) {
    throw new AppError("Admin not found", 404);
  }

  return admin;
}

module.exports = { login, verifyOtp, getMe };
