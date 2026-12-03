/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.schema.alterTable("properties", (table) => {
    table.timestamp("deleted_at", { useTz: true }).nullable();
    table.index(["user_id", "deleted_at"], "properties_user_id_deleted_at_idx");
  });
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.schema.alterTable("properties", (table) => {
    table.dropIndex(["user_id", "deleted_at"], "properties_user_id_deleted_at_idx");
    table.dropColumn("deleted_at");
  });
};
