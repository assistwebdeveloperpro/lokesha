/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.schema.createTable("pg_featured", (table) => {
    table.uuid("id").primary().defaultTo(knex.raw("gen_random_uuid()"));
    table.uuid("property_id").notNullable().unique().references("id").inTable("properties").onDelete("CASCADE");
    table.integer("sort_order").notNullable();
    table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
    table.timestamp("updated_at").notNullable().defaultTo(knex.fn.now());
    table.index("sort_order");
  });

  await knex.raw("ALTER TABLE pg_featured ADD CONSTRAINT pg_featured_sort_order_check CHECK (sort_order > 0)");
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.schema.dropTableIfExists("pg_featured");
};
