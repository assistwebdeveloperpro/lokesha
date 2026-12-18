const { db } = require("../../../../config/db");

const TABLE = "message_delivery_settings";
const COLUMNS = ["email_enabled", "whatsapp_enabled", "sms_enabled", "updated_at"];

async function findSettings() {
  return db(TABLE).where({ id: 1 }).first(COLUMNS);
}

const DEFAULT_COLUMNS = { email_enabled: true, whatsapp_enabled: false, sms_enabled: false };

// Update first: an upsert checks the insert row against the CHECK constraint before resolving the conflict
async function saveSettings(columns, adminId) {
  const values = { ...columns, updated_by: adminId };
  const [updated] = await db(TABLE)
    .where({ id: 1 })
    .update({ ...values, updated_at: db.fn.now() })
    .returning(COLUMNS);
  if (updated) return updated;

  const [created] = await db(TABLE)
    .insert({ id: 1, ...DEFAULT_COLUMNS, ...values })
    .onConflict("id")
    .merge({ ...values, updated_at: db.fn.now() })
    .returning(COLUMNS);
  return created;
}

module.exports = { findSettings, saveSettings };
