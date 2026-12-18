const nodemailer = require("nodemailer");
const { getDeliverySettings } = require("../modules/master/dashboard/message-delivery-settings/message-delivery-settings.service");

let transporter;

function getTransporter() {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT) || 587;

    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }

  return transporter;
}

// Falls back to sending when the setting cannot be read, so a lookup failure never blocks mail
async function isEmailEnabled() {
  try {
    return (await getDeliverySettings()).email;
  } catch (error) {
    console.error("Email delivery setting lookup failed:", error);
    return true;
  }
}

async function sendMail({ to, subject, text, html }) {
  if (!(await isEmailEnabled())) return null;

  return getTransporter().sendMail({
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
    to,
    subject,
    text,
    html,
  });
}

module.exports = { sendMail };
