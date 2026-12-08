/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.schema.alterTable("admins", (table) => {
    table.string("email", 255).nullable().unique();
  });
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.schema.alterTable("admins", (table) => {
    table.dropColumn("email");
  });
};
