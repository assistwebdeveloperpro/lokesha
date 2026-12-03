const OTP_EXPIRY_SECONDS = Number(process.env.OTP_EXPIRY_SECONDS) || 300;

function generateOtp() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

function getOtpExpiry() {
  return new Date(Date.now() + OTP_EXPIRY_SECONDS * 1000);
}

// Until SMS delivery exists, the OTP is returned so the UI can show it in a toast.
function buildOtpDelivery(otpCode) {
  return { otp_expires_in: OTP_EXPIRY_SECONDS, otp: otpCode };
}

module.exports = { generateOtp, getOtpExpiry, buildOtpDelivery, OTP_EXPIRY_SECONDS };
