/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.raw(`
    ALTER TABLE residential_properties
      DROP CONSTRAINT IF EXISTS residential_properties_basement_floors_check,
      ADD CONSTRAINT residential_properties_basement_floors_check CHECK (
        basement_floors IS NULL OR basement_floors BETWEEN 0 AND 4
      )
  `);
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.raw(`
    ALTER TABLE residential_properties
      DROP CONSTRAINT IF EXISTS residential_properties_basement_floors_check,
      ADD CONSTRAINT residential_properties_basement_floors_check CHECK (
        basement_floors IS NULL OR basement_floors BETWEEN 0 AND 3
      )
  `);
};
