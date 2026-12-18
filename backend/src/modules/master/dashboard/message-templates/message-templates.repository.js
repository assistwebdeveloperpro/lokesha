const { db } = require("../../../../config/db");

const TABLE = "message_templates";
const COLUMNS = ["id", "channel", "template_type", "name", "description", "regarding", "content", "sequence", "updated_at"];

async function findByChannel(channel) {
  return db(TABLE).where({ channel }).orderBy("sequence", "asc").select(COLUMNS);
}

async function findById(id) {
  return db(TABLE).where({ id }).first(COLUMNS);
}

// Sequence is read and written in one transaction, the unique index guards concurrent creates
async function createWithNextSequence(channel, columns, adminId) {
  return db.transaction(async (trx) => {
    const { max } = await trx(TABLE).where({ channel }).max("sequence as max").first();
    const [template] = await trx(TABLE)
      .insert({ ...columns, channel, sequence: (max ?? 0) + 1, created_by: adminId, updated_by: adminId })
      .returning(COLUMNS);
    return template;
  });
}

async function updateById(id, columns, adminId) {
  const [template] = await db(TABLE)
    .where({ id })
    .update({ ...columns, updated_by: adminId, updated_at: db.fn.now() })
    .returning(COLUMNS);
  return template;
}

module.exports = { findByChannel, findById, createWithNextSequence, updateById };
