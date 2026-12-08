/** @param {import('knex').Knex} knex */
exports.seed = async function seed(knex) {
  await knex("admins")
    .insert({
      name: "Admin",
      mobile_number: "9876543210",
      email: "lokesharealty8@gmail.com",
    })
    .onConflict("mobile_number")
    .merge(["email"]);
};
