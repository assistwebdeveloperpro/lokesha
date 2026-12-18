const { db } = require("../../../../config/db");

async function findBySystemKey(channel, systemKey) {
  return db("message_templates").where({ channel, system_key: systemKey }).first(["name", "regarding", "content"]);
}

module.exports = { findBySystemKey };
