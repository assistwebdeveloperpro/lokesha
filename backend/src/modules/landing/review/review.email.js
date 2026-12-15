const { sendMail } = require("../../../utils/mailer");

const BRAND_NAME = "Lokesha Realty";

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

function buildReviewThankYouEmail({ name, rating }) {
  const safeName = escapeHtml(name);
  const stars = "★".repeat(rating) + "☆".repeat(5 - rating);

  const text = [
    `Hello ${name},`,
    "",
    `Thank you for sharing your feedback with ${BRAND_NAME}. We have received your ${rating}-star rating.`,
    "Your words help us improve and serve every property seeker, owner and builder better.",
    "",
    `Warm regards,`,
    `Team ${BRAND_NAME}`,
  ].join("\n");

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;padding:24px;color:#1f2937">
      <h2 style="margin:0 0 16px;color:#111827">${BRAND_NAME}</h2>
      <p style="margin:0 0 12px">Hello ${safeName},</p>
      <p style="margin:0 0 16px">Thank you for taking the time to share your feedback with ${BRAND_NAME}.</p>
      <p style="margin:0 0 16px;font-size:28px;letter-spacing:4px;text-align:center;color:#0ea5e9;background:#f0f9ff;border-radius:8px;padding:12px">${stars}</p>
      <p style="margin:0 0 16px">Your words help us improve and serve every property seeker, owner and builder better.</p>
      <p style="margin:0;color:#6b7280;font-size:13px">Warm regards,<br />Team ${BRAND_NAME}</p>
    </div>`;

  return { subject: `Thank you for your feedback - ${BRAND_NAME}`, text, html };
}

async function sendReviewThankYouEmail({ to, name, rating }) {
  return sendMail({ to, ...buildReviewThankYouEmail({ name, rating }) });
}

module.exports = { sendReviewThankYouEmail, buildReviewThankYouEmail };
