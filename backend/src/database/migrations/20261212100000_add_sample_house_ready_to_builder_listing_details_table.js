/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.schema.alterTable("builder_listing_details", (table) => {
    table.boolean("sample_house_ready").nullable();
  });
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.schema.alterTable("builder_listing_details", (table) => {
    table.dropColumn("sample_house_ready");
  });
};
