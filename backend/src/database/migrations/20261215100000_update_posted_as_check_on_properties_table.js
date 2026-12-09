/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.raw("ALTER TABLE properties DROP CONSTRAINT IF EXISTS properties_posted_as_check");

  await knex("properties").where({ posted_as: "builder" }).update({ posted_as: "builder_project" });
  await knex("properties")
    .whereIn("posted_as", ["buyer_owner_tenant", "agent"])
    .update({ posted_as: "individual_property" });

  await knex.raw(`
    ALTER TABLE properties
      ADD CONSTRAINT properties_posted_as_check CHECK (
        posted_as IS NULL OR posted_as IN ('individual_property','builder_project')
      )
  `);
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.raw("ALTER TABLE properties DROP CONSTRAINT IF EXISTS properties_posted_as_check");

  await knex("properties").where({ posted_as: "builder_project" }).update({ posted_as: "builder" });
  await knex("properties")
    .where({ posted_as: "individual_property" })
    .update({ posted_as: "buyer_owner_tenant" });

  await knex.raw(`
    ALTER TABLE properties
      ADD CONSTRAINT properties_posted_as_check CHECK (
        posted_as IS NULL OR posted_as IN ('buyer_owner_tenant','agent','builder')
      )
  `);
};
