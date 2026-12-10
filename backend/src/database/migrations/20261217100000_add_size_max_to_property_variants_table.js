/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.schema.alterTable("property_variants", (table) => {
    table.decimal("size_max", 12, 2).nullable();
  });

  await knex.raw(`
    ALTER TABLE property_variants
      ADD CONSTRAINT property_variants_size_max_check CHECK (
        size_max IS NULL OR (size IS NOT NULL AND size_max >= size)
      )
  `);
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.raw("ALTER TABLE property_variants DROP CONSTRAINT IF EXISTS property_variants_size_max_check");
  await knex.schema.alterTable("property_variants", (table) => {
    table.dropColumn("size_max");
  });
};
