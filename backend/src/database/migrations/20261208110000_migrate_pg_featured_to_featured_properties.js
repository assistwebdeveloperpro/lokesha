/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.raw(`
    INSERT INTO featured_properties (id, property_type, property_id, sort_order, created_at, updated_at)
    SELECT id, 'pg', property_id, sort_order, created_at, updated_at FROM pg_featured
  `);

  await knex.schema.dropTableIfExists("pg_featured");
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.schema.createTable("pg_featured", (table) => {
    table.uuid("id").primary().defaultTo(knex.raw("gen_random_uuid()"));
    table.uuid("property_id").notNullable().unique().references("id").inTable("properties").onDelete("CASCADE");
    table.integer("sort_order").notNullable();
    table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
    table.timestamp("updated_at").notNullable().defaultTo(knex.fn.now());
    table.index("sort_order");
  });

  await knex.raw("ALTER TABLE pg_featured ADD CONSTRAINT pg_featured_sort_order_check CHECK (sort_order > 0)");

  await knex.raw(`
    INSERT INTO pg_featured (id, property_id, sort_order, created_at, updated_at)
    SELECT id, property_id, sort_order, created_at, updated_at FROM featured_properties WHERE property_type = 'pg'
  `);

  await knex("featured_properties").where({ property_type: "pg" }).del();
};
