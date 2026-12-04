/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.schema.createTable("featured_properties", (table) => {
    table.uuid("id").primary().defaultTo(knex.raw("gen_random_uuid()"));
    table.string("property_type", 30).notNullable();
    table.uuid("property_id").notNullable().references("id").inTable("properties").onDelete("CASCADE");
    table.integer("sort_order").notNullable();
    table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
    table.timestamp("updated_at").notNullable().defaultTo(knex.fn.now());
    table.unique(["property_type", "property_id"]);
    table.index(["property_type", "sort_order"]);
  });

  await knex.raw(
    "ALTER TABLE featured_properties ADD CONSTRAINT featured_properties_sort_order_check CHECK (sort_order > 0)"
  );
  await knex.raw(
    "ALTER TABLE featured_properties ADD CONSTRAINT featured_properties_property_type_check CHECK (property_type IN ('pg', 'plot_land'))"
  );
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.schema.dropTableIfExists("featured_properties");
};
