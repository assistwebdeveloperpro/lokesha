/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.schema.alterTable("properties", (table) => {
    table.timestamp("details_pending_notified_at").nullable();
  });

  // Serves the daily job that looks for drafts not yet notified
  await knex.raw(
    "CREATE INDEX properties_details_pending_idx ON properties (created_at) WHERE status = 'draft' AND details_pending_notified_at IS NULL"
  );
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.raw("DROP INDEX IF EXISTS properties_details_pending_idx");
  await knex.schema.alterTable("properties", (table) => {
    table.dropColumn("details_pending_notified_at");
  });
};
