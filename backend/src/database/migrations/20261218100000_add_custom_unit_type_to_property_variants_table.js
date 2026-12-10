/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.schema.alterTable("property_variants", (table) => {
    table.string("custom_unit_type", 60).nullable();
  });
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.schema.alterTable("property_variants", (table) => {
    table.dropColumn("custom_unit_type");
  });
};
