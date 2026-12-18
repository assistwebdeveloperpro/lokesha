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
  [TEMPLATE_CHANNELS.EMAIL]: [
    "user_name",
    "otp",
    "recipient_name",
    "property_title",
    "rejection_reason",
    "resume_url",
    "manage_url",
    "property_url",
  ],
  [TEMPLATE_CHANNELS.WHATSAPP]: [],
  [TEMPLATE_CHANNELS.SMS]: [],
});

const PLACEHOLDER_SAMPLE_VALUES = Object.freeze({
  user_name: "Rahul Sharma",
  otp: "1234",
  recipient_name: "Rahul Sharma",
  property_title: "Shyam Swastik",
  rejection_reason: "Photos are not clear",
  resume_url: "https://lokesha.com/user/properties/post-new-properties?edit=3f2b8c1e",
  manage_url: "https://lokesha.com/user/properties/manage-properties",
  property_url: "https://lokesha.com/property-details/3-bhk-1200-sq-ft-flat-apartment-for-sale-bopal-in-ahmedabad&id=3f2b8c1e-5d4a-4b7e-9c1a-2f6d8e0a7b34",
});

const CHANNEL_CODE_PREFIX = Object.freeze({
  [TEMPLATE_CHANNELS.EMAIL]: "EMAIL",
  [TEMPLATE_CHANNELS.WHATSAPP]: "WHATSAPP",
  [TEMPLATE_CHANNELS.SMS]: "SMS",
});

// Stable keys that code looks templates up by, the editable template type is never used for this
const SYSTEM_TEMPLATE_KEYS = Object.freeze({
  OTP_VERIFICATION: "otp_verification",
  LISTING_DETAILS_PENDING: "listing_details_pending",
  LISTING_SUBMITTED: "listing_submitted",
  LISTING_APPROVED: "listing_approved",
  LISTING_REJECTED: "listing_rejected",
  LISTING_SPOTLIGHT: "listing_spotlight",
  LISTING_RESUBMITTED: "listing_resubmitted",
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
