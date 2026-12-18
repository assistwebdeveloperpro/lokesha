/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.schema.createTable("message_delivery_settings", (table) => {
    table.integer("id").primary();
    table.boolean("email_enabled").notNullable().defaultTo(true);
    table.boolean("whatsapp_enabled").notNullable().defaultTo(false);
    table.boolean("sms_enabled").notNullable().defaultTo(false);
    table.uuid("updated_by").nullable().references("id").inTable("admins").onDelete("SET NULL");
    table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
    table.timestamp("updated_at").notNullable().defaultTo(knex.fn.now());
  });

  await knex.raw(`
    ALTER TABLE message_delivery_settings
      ADD CONSTRAINT message_delivery_settings_single_row_check CHECK (id = 1),
      ADD CONSTRAINT message_delivery_settings_channel_enabled_check CHECK (email_enabled OR whatsapp_enabled OR sms_enabled)
  `);
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.schema.dropTableIfExists("message_delivery_settings");
};
