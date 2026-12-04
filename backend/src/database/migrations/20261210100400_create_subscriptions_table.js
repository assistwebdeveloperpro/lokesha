/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await knex.schema.createTable("subscriptions", (table) => {
    table.uuid("id").primary().defaultTo(knex.raw("gen_random_uuid()"));
    table.uuid("user_id").notNullable().references("id").inTable("users").onDelete("RESTRICT");
    table.uuid("package_id").notNullable().references("id").inTable("subscription_packages").onDelete("RESTRICT");
    table.uuid("order_id").nullable().unique().references("id").inTable("subscription_orders").onDelete("RESTRICT");
    table.string("source", 20).notNullable().defaultTo("purchase");
    table.integer("additional_listings").notNullable();
    table.integer("duration_months").notNullable();
    table.integer("unit_price").notNullable().defaultTo(0);
    table.integer("total_amount").notNullable().defaultTo(0);
    table.string("status", 12).notNullable().defaultTo("active");
    table.timestamp("starts_at").notNullable().defaultTo(knex.fn.now());
    table.timestamp("expires_at").notNullable();
    table.timestamp("expiry_reminder_7d_sent_at").nullable();
    table.timestamp("expiry_reminder_1d_sent_at").nullable();
    table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
    table.timestamp("updated_at").notNullable().defaultTo(knex.fn.now());
    table.index(["user_id", "status", "expires_at"], "subscriptions_user_status_expires_idx");
    table.index(["status", "expires_at"], "subscriptions_status_expires_idx");
  });

  await knex.raw(`
    ALTER TABLE subscriptions
      ADD CONSTRAINT subscriptions_source_check CHECK (source IN ('purchase','admin_grant')),
      ADD CONSTRAINT subscriptions_status_check CHECK (status IN ('active','expired','cancelled','refunded')),
      ADD CONSTRAINT subscriptions_listings_check CHECK (additional_listings >= 1 AND duration_months >= 1),
      ADD CONSTRAINT subscriptions_period_check CHECK (expires_at > starts_at)
  `);

};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.schema.dropTableIfExists("subscriptions");
};
