/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.schema.alterTable("builder_listing_details", (table) => {
    table.string("sample_house_availability", 20).nullable();
  });

  await knex("builder_listing_details")
    .where({ sample_house_ready: true })
    .update({ sample_house_availability: "available" });
  await knex("builder_listing_details")
    .where({ sample_house_ready: false })
    .update({ sample_house_availability: "not-available" });

  await knex.schema.alterTable("builder_listing_details", (table) => {
    table.dropColumn("sample_house_ready");
  });
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.schema.alterTable("builder_listing_details", (table) => {
    table.boolean("sample_house_ready").nullable();
  });

  await knex("builder_listing_details")
    .where({ sample_house_availability: "available" })
    .update({ sample_house_ready: true });
  await knex("builder_listing_details")
    .whereIn("sample_house_availability", ["not-available", "coming-soon"])
    .update({ sample_house_ready: false });

  await knex.schema.alterTable("builder_listing_details", (table) => {
    table.dropColumn("sample_house_availability");
  });
};
