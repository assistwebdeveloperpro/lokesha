const { sendMail } = require("./mailer");
const { OTP_EXPIRY_SECONDS } = require("./otp");
const { TEMPLATE_CHANNELS, SYSTEM_TEMPLATE_KEYS } = require("../modules/shared/message-templates/constants/message-templates.constants");
const { findBySystemKey } = require("../modules/shared/message-templates/repositories/message-template.repository");
const { escapeHtml, renderTemplate, renderTemplateHtml } = require("../modules/shared/message-templates/utils/message-template.utils");
const { BRAND_NAME, formatOtpCode, wrapEmailHtml } = require("../modules/shared/message-templates/utils/email-layout");

const OTP_SUBJECT = `Your ${BRAND_NAME} verification code`;
const OTP_SENT_MESSAGE = "We've sent a verification code to your registered email address. Please check your inbox.";
const OTP_SEND_FAILED_MESSAGE = "Unable to send the verification code right now. Please try again.";

// Used when the admin template is missing or cannot be read, so sign in never breaks
function buildDefaultOtpEmail({ name, otpCode }) {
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

  const html = wrapEmailHtml(
    [
      `<p style="margin:0 0 12px">${escapeHtml(greeting)}</p>`,
      `<p style="margin:0 0 12px">Your ${BRAND_NAME} verification code is:</p>`,
      `<p style="margin:0 0 16px">${formatOtpCode(escapeHtml(otpCode))}</p>`,
      `<p style="margin:0 0 12px">This code is valid for ${expiryMinutes} minutes. Please do not share it with anyone.</p>`,
      `<p style="margin:0;color:#64748b;font-size:13px">If you did not request this code, you can safely ignore this email.</p>`,
    ].join(""),
  );

  return { subject: OTP_SUBJECT, text, html };
}

async function findOtpTemplate() {
  try {
    return await findBySystemKey(TEMPLATE_CHANNELS.EMAIL, SYSTEM_TEMPLATE_KEYS.OTP_VERIFICATION);
  } catch (error) {
    console.error("OTP email template lookup failed:", error);
    return null;
  }
}

// The template's Regarding field is the subject line
function buildTemplatedOtpEmail(template, { name, otpCode }) {
  const values = { user_name: name || "there", otp: otpCode };
  const bodyHtml = renderTemplateHtml(template.content, values, { otp: formatOtpCode });

  return {
    subject: template.regarding?.trim() || OTP_SUBJECT,
    text: renderTemplate(template.content, values),
    html: wrapEmailHtml(bodyHtml),
  };
}

async function buildOtpEmail({ name, otpCode }) {
  const template = await findOtpTemplate();
  return template ? buildTemplatedOtpEmail(template, { name, otpCode }) : buildDefaultOtpEmail({ name, otpCode });
}

async function sendOtpEmail({ to, name, otpCode }) {
  return sendMail({ to, ...(await buildOtpEmail({ name, otpCode })) });
}

module.exports = { sendOtpEmail, buildOtpEmail, OTP_SENT_MESSAGE, OTP_SEND_FAILED_MESSAGE };
