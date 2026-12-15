/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.schema.alterTable("property_requirements", (table) => {
    table.bigInteger("budget_min").nullable();
    table.bigInteger("budget_max").nullable();
    table.string("construction_status", 20).nullable();
    table.integer("area_min").nullable();
    table.integer("area_max").nullable();
    table.smallint("bedrooms").nullable();
    table.string("submitted_as", 30).nullable();
    table.boolean("whatsapp_updates").notNullable().defaultTo(false);
  });
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.schema.alterTable("property_requirements", (table) => {
    table.dropColumn("budget_min");
    table.dropColumn("budget_max");
    table.dropColumn("construction_status");
    table.dropColumn("area_min");
    table.dropColumn("area_max");
    table.dropColumn("bedrooms");
    table.dropColumn("submitted_as");
    table.dropColumn("whatsapp_updates");
  });
};
