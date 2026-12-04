const OLD_TABLES = [
  "subscription_admin_actions",
  "subscription_credit_ledger",
  "subscription_invoices",
  "subscription_package_audit_logs",
  "user_subscriptions",
  "subscription_orders",
  "subscription_packages",
];

/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.schema.alterTable("properties", (table) => {
    table.dropColumn("subscription_id");
    table.dropColumn("credit_consumed_at");
  });

  for (const tableName of OLD_TABLES) {
    await knex.schema.dropTableIfExists(tableName);
  }

  // Invoice numbers restart because the old invoices are gone
  await knex("invoice_sequences").del();
};

/** @param {import('knex').Knex} knex */
exports.down = async function down() {
  throw new Error("Irreversible: the credit based subscription data is dropped");
};
