/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.schema.createTable("message_templates", (table) => {
    table.uuid("id").primary().defaultTo(knex.raw("gen_random_uuid()"));
    table.string("channel", 20).notNullable();
    table.string("template_type", 100).notNullable();
    table.string("name", 150).notNullable();
    table.text("description").nullable();
    table.string("regarding", 255).nullable();
    table.text("content").notNullable();
    table.integer("sequence").notNullable();
    table.string("system_key", 50).nullable();
    table.uuid("created_by").nullable().references("id").inTable("admins").onDelete("SET NULL");
    table.uuid("updated_by").nullable().references("id").inTable("admins").onDelete("SET NULL");
    table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
    table.timestamp("updated_at").notNullable().defaultTo(knex.fn.now());

    table.unique(["channel", "template_type"]);
    table.unique(["channel", "sequence"]);
    table.unique(["channel", "system_key"]);
    table.index("channel");
  });

  await knex.raw(`
    ALTER TABLE message_templates
      ADD CONSTRAINT message_templates_channel_check CHECK (channel IN ('email','whatsapp','sms')),
      ADD CONSTRAINT message_templates_sequence_check CHECK (sequence >= 1)
  `);
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.schema.dropTableIfExists("message_templates");
};
