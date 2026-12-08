const { sendMail } = require("./mailer");
const { OTP_EXPIRY_SECONDS } = require("./otp");

const BRAND_NAME = "Lokesha Realty";
const OTP_SENT_MESSAGE = "We've sent a verification code to your registered email address. Please check your inbox.";
const OTP_SEND_FAILED_MESSAGE = "Unable to send the verification code right now. Please try again.";

function buildOtpEmail({ name, otpCode }) {
  const expiryMinutes = Math.max(1, Math.round(OTP_EXPIRY_SECONDS / 60));
  const greeting = name ? `Hello ${name},` : "Hello,";

  const text = [
    greeting,
    "",
    `Your ${BRAND_NAME} verification code is: ${otpCode}`,
    `This code is valid for ${expiryMinutes} minutes. Please do not share it with anyone.`,
    "",
    "If you did not request this code, you can safely ignore this email.",
  ].join("\n");

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;padding:24px;color:#1f2937">
      <h2 style="margin:0 0 16px;color:#111827">${BRAND_NAME}</h2>
      <p style="margin:0 0 12px">${greeting}</p>
      <p style="margin:0 0 16px">Use the verification code below to continue signing in.</p>
      <p style="margin:0 0 16px;font-size:32px;font-weight:700;letter-spacing:8px;text-align:center;background:#f3f4f6;border-radius:8px;padding:16px">${otpCode}</p>
      <p style="margin:0 0 12px">This code is valid for ${expiryMinutes} minutes. Please do not share it with anyone.</p>
      <p style="margin:0;color:#6b7280;font-size:13px">If you did not request this code, you can safely ignore this email.</p>
    </div>`;

  return { subject: `Your ${BRAND_NAME} verification code`, text, html };
}

async function sendOtpEmail({ to, name, otpCode }) {
  return sendMail({ to, ...buildOtpEmail({ name, otpCode }) });
}

module.exports = { sendOtpEmail, buildOtpEmail, OTP_SENT_MESSAGE, OTP_SEND_FAILED_MESSAGE };
