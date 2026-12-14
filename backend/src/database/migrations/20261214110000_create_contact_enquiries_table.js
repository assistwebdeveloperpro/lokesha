/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.schema.createTable("contact_enquiries", (table) => {
    table.uuid("id").primary().defaultTo(knex.raw("gen_random_uuid()"));
    table.string("full_name", 150).notNullable();
    table.string("mobile_number", 10).notNullable();
    table.string("email", 150).nullable();
    table.string("city", 100).nullable();
    table.text("message").notNullable();
    table.timestamp("deleted_at").nullable();
    table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
    table.timestamp("updated_at").notNullable().defaultTo(knex.fn.now());

    table.index("created_at");
    table.index("mobile_number");
    table.index("deleted_at");
  });

  await knex.schema.alterTable("admin_notifications", (table) => {
    table.uuid("contact_enquiry_id").nullable().references("id").inTable("contact_enquiries").onDelete("SET NULL");
    table.index("contact_enquiry_id");
  });
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.schema.alterTable("admin_notifications", (table) => {
    table.dropIndex("contact_enquiry_id");
    table.dropColumn("contact_enquiry_id");
  });

  await knex.schema.dropTableIfExists("contact_enquiries");
};
