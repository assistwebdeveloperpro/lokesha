const TEMPLATE_CHANNELS = Object.freeze({
  EMAIL: "email",
  WHATSAPP: "whatsapp",
  SMS: "sms",
});

// Channels whose templates can be created and edited today
const EDITABLE_TEMPLATE_CHANNELS = Object.freeze([TEMPLATE_CHANNELS.EMAIL]);

// Delivery switches the admin can change today, SMS stays read only
const EDITABLE_DELIVERY_CHANNELS = Object.freeze([TEMPLATE_CHANNELS.EMAIL, TEMPLATE_CHANNELS.WHATSAPP]);

const TEMPLATE_PLACEHOLDERS = Object.freeze({
  [TEMPLATE_CHANNELS.EMAIL]: ["user_name", "otp"],
  [TEMPLATE_CHANNELS.WHATSAPP]: [],
  [TEMPLATE_CHANNELS.SMS]: [],
});

const PLACEHOLDER_SAMPLE_VALUES = Object.freeze({
  user_name: "Rahul Sharma",
  otp: "123456",
});

const CHANNEL_CODE_PREFIX = Object.freeze({
  [TEMPLATE_CHANNELS.EMAIL]: "EMAIL",
  [TEMPLATE_CHANNELS.WHATSAPP]: "WHATSAPP",
  [TEMPLATE_CHANNELS.SMS]: "SMS",
});

// Stable keys that code looks templates up by, the editable template type is never used for this
const SYSTEM_TEMPLATE_KEYS = Object.freeze({
  OTP_VERIFICATION: "otp_verification",
});

const TEMPLATE_LIMITS = Object.freeze({
  templateType: 100,
  name: 150,
  description: 1000,
  regarding: 255,
  content: 10000,
});

module.exports = {
  TEMPLATE_CHANNELS,
  EDITABLE_TEMPLATE_CHANNELS,
  EDITABLE_DELIVERY_CHANNELS,
  TEMPLATE_PLACEHOLDERS,
  PLACEHOLDER_SAMPLE_VALUES,
  CHANNEL_CODE_PREFIX,
  SYSTEM_TEMPLATE_KEYS,
  TEMPLATE_LIMITS,
};
