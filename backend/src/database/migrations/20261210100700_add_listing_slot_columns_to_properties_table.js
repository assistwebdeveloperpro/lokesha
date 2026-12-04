const SUBSCRIPTION_INDEX = "properties_subscription_id_idx";

/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.schema.alterTable("properties", (table) => {
    table.uuid("subscription_id").nullable().references("id").inTable("subscriptions").onDelete("SET NULL");
    table.string("slot_type", 10).nullable();
    table.timestamp("slot_activated_at").nullable();
    table.index(["subscription_id"], SUBSCRIPTION_INDEX);
  });

  await knex.raw(`
    ALTER TABLE properties
      ADD CONSTRAINT properties_slot_type_check CHECK (slot_type IS NULL OR slot_type IN ('free','standard'))
  `);
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.raw("ALTER TABLE properties DROP CONSTRAINT IF EXISTS properties_slot_type_check");
  await knex.schema.alterTable("properties", (table) => {
    table.dropIndex(["subscription_id"], SUBSCRIPTION_INDEX);
    table.dropColumn("slot_activated_at");
    table.dropColumn("slot_type");
    table.dropColumn("subscription_id");
  });
};
