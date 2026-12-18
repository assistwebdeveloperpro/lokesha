const { sendMail } = require("./mailer");
const { TEMPLATE_CHANNELS, SYSTEM_TEMPLATE_KEYS } = require("../modules/shared/message-templates/constants/message-templates.constants");
const { findBySystemKey } = require("../modules/shared/message-templates/repositories/message-template.repository");
const { renderTemplate, renderTemplateHtml } = require("../modules/shared/message-templates/utils/message-template.utils");
const { wrapEmailHtml } = require("../modules/shared/message-templates/utils/email-layout");
const listingEmailRepository = require("../modules/shared/property/repositories/listing-email.repository");
const { encodeShortCode } = require("../modules/shared/property/utils/property-short-code.util");

const DEFAULT_SITE_URL = "https://lokesha.com";
const FALLBACK_RECIPIENT_NAME = "there";
const FALLBACK_REJECTION_REASON = "Some details need to be corrected";

const STAFF_LISTED_BY = "lokesha_staff";
const ADMIN_LISTED_BY = "admin";
const ADMIN_ALLOWED_KEYS = [SYSTEM_TEMPLATE_KEYS.LISTING_DETAILS_PENDING];

const URL_PLACEHOLDERS = ["resume_url", "manage_url", "property_url"];
const LINK_FORMATTERS = Object.fromEntries(
  URL_PLACEHOLDERS.map((token) => [token, (escapedUrl) => `<a href="${escapedUrl}" style="color:#2563eb">${escapedUrl}</a>`])
);

const getSiteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, "");

const buildResumeUrl = (propertyId) => `${getSiteUrl()}/user/properties/post-new-properties?edit=${encodeURIComponent(propertyId)}`;
const buildManageUrl = () => `${getSiteUrl()}/user/properties/manage-properties`;
const buildShortUrl = (listingNumber) => `${getSiteUrl()}/p_detail/${encodeShortCode(listingNumber)}`;

// Staff and admin listings never reach the end customer, see the recipient rules of the spec
function resolveRecipient(listing, systemKey) {
  if (listing.listed_by === ADMIN_LISTED_BY) {
    return ADMIN_ALLOWED_KEYS.includes(systemKey) ? { name: listing.admin_name, email: listing.admin_email } : null;
  }
  if (listing.listed_by === STAFF_LISTED_BY) {
    return { name: listing.admin_name, email: listing.admin_email };
  }
  return { name: listing.user_name, email: listing.user_email };
}

async function resolveValues(systemKey, listing, recipient) {
  const values = {
    recipient_name: recipient.name || FALLBACK_RECIPIENT_NAME,
    property_title: listing.project_name || listing.title,
    resume_url: buildResumeUrl(listing.id),
    manage_url: buildManageUrl(),
    property_url: buildShortUrl(listing.listing_number),
  };

  if (systemKey === SYSTEM_TEMPLATE_KEYS.LISTING_REJECTED) {
    values.rejection_reason = (await listingEmailRepository.findLastRejectionReason(listing.id)) || FALLBACK_REJECTION_REASON;
  }
  return values;
}

function buildListingEmail(template, values) {
  return {
    subject: template.regarding?.trim() || template.name,
    text: renderTemplate(template.content, values),
    html: wrapEmailHtml(renderTemplateHtml(template.content, values, LINK_FORMATTERS)),
  };
}

// Never throws and resolves to true only when a mail was handed over, a failure must not break the listing action
async function sendListingEmail(systemKey, propertyId) {
  try {
    const template = await findBySystemKey(TEMPLATE_CHANNELS.EMAIL, systemKey);
    if (!template) {
      console.error(`Listing email skipped, template ${systemKey} not found`);
      return false;
    }

    const listing = await listingEmailRepository.findListingForEmail(propertyId);
    if (!listing) return false;

    const recipient = resolveRecipient(listing, systemKey);
    if (!recipient) return false;
    if (!recipient.email) {
      console.warn(`Listing email ${systemKey} skipped for property ${propertyId}, recipient has no email`);
      return false;
    }

    const values = await resolveValues(systemKey, listing, recipient);
    return Boolean(await sendMail({ to: recipient.email, ...buildListingEmail(template, values) }));
  } catch (error) {
    console.error(`Listing email ${systemKey} failed for property ${propertyId}:`, error.message);
    return false;
  }
}

module.exports = { sendListingEmail, resolveRecipient, buildListingEmail };
