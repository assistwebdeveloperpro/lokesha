const repository = require("./message-delivery-settings.repository");
const { TEMPLATE_CHANNELS } = require("../../../shared/message-templates/constants/message-templates.constants");
const { AppError } = require("../../../shared/property/utils/property.errors");

const CHANNEL_COLUMNS = {
  [TEMPLATE_CHANNELS.EMAIL]: "email_enabled",
  [TEMPLATE_CHANNELS.WHATSAPP]: "whatsapp_enabled",
  [TEMPLATE_CHANNELS.SMS]: "sms_enabled",
};

const DEFAULT_ROW = { email_enabled: true, whatsapp_enabled: false, sms_enabled: false, updated_at: null };

function toSettings(row) {
  return {
    email: row.email_enabled,
    whatsapp: row.whatsapp_enabled,
    sms: row.sms_enabled,
    updatedAt: row.updated_at ?? null,
  };
}

async function getDeliverySettings() {
  return toSettings((await repository.findSettings()) ?? DEFAULT_ROW);
}

async function getEnabledChannels() {
  const settings = await getDeliverySettings();
  return Object.values(TEMPLATE_CHANNELS).filter((channel) => settings[channel]);
}

// The stored row is merged with the change so partial updates can never switch every channel off
async function updateDeliverySettings(adminId, payload) {
  const current = (await repository.findSettings()) ?? DEFAULT_ROW;
  const changes = Object.fromEntries(Object.entries(payload).map(([channel, enabled]) => [CHANNEL_COLUMNS[channel], enabled]));
  const next = { ...current, ...changes };

  if (!Object.values(CHANNEL_COLUMNS).some((column) => next[column])) {
    throw new AppError("At least one channel must be enabled", 400);
  }

  return toSettings(await repository.saveSettings(changes, adminId));
}

module.exports = { getDeliverySettings, getEnabledChannels, updateDeliverySettings };
