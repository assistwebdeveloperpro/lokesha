const QUANTITY_CHECK = "subscription_orders_quantity_check";
const TYPE_CHECK = "subscription_orders_order_type_check";
const PROPERTY_INDEX = "subscription_orders_property_idx";
const LEAD_RANGE_CHECK = "subscription_packages_lead_range_check";
const EXTRA_LEADS_CHECK = "properties_extra_leads_check";
const LEAD_PACK_NOTIFICATION = "lead_pack_purchased";

// Credit notes point at their invoice, so they go first
async function deleteLeadPackOrders(knex) {
  const orderIds = knex("subscription_orders").where({ order_type: "lead_pack" }).select("id");

  await knex("subscription_invoices").whereIn("order_id", orderIds).whereNotNull("parent_invoice_id").del();
  await knex("subscription_invoices").whereIn("order_id", orderIds).del();
  await knex("subscription_orders").where({ order_type: "lead_pack" }).del();
}

/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await deleteLeadPackOrders(knex);

  await knex.raw(`
    ALTER TABLE subscription_orders
      DROP CONSTRAINT ${QUANTITY_CHECK},
      DROP CONSTRAINT ${TYPE_CHECK},
      ADD CONSTRAINT ${QUANTITY_CHECK} CHECK (listings >= 1 AND months >= 1)
  `);

  await knex.schema.alterTable("subscription_orders", (table) => {
    table.dropIndex(["property_id"], PROPERTY_INDEX);
    table.integer("price_per_listing_month").notNullable().alter();
    table.integer("months").notNullable().alter();
    table.integer("listings").notNullable().alter();
    table.dropColumn("price_per_lead");
    table.dropColumn("leads");
    table.dropColumn("property_id");
    table.dropColumn("order_type");
  });

  await knex("subscription_packages").where({ code: "leads" }).del();
  await knex.raw(`ALTER TABLE subscription_packages DROP CONSTRAINT IF EXISTS ${LEAD_RANGE_CHECK}`);
  await knex.schema.alterTable("subscription_packages", (table) => {
    table.dropColumn("max_leads");
    table.dropColumn("min_leads");
    table.dropColumn("price_per_lead");
  });

  await knex.raw(`ALTER TABLE properties DROP CONSTRAINT IF EXISTS ${EXTRA_LEADS_CHECK}`);
  await knex.schema.alterTable("properties", (table) => {
    table.dropColumn("extra_leads");
  });

  await knex("property_status_notifications").where({ type: LEAD_PACK_NOTIFICATION }).del();
  await knex("admin_notifications").where({ type: LEAD_PACK_NOTIFICATION }).del();
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await knex.schema.alterTable("properties", (table) => {
    table.integer("extra_leads").notNullable().defaultTo(0);
  });
  await knex.raw(`ALTER TABLE properties ADD CONSTRAINT ${EXTRA_LEADS_CHECK} CHECK (extra_leads >= 0)`);

  await knex.schema.alterTable("subscription_packages", (table) => {
    table.integer("price_per_lead").nullable();
    table.integer("min_leads").nullable();
    table.integer("max_leads").nullable();
  });
  await knex.raw(`
    ALTER TABLE subscription_packages
      ADD CONSTRAINT ${LEAD_RANGE_CHECK} CHECK (
        (price_per_lead IS NULL OR price_per_lead >= 0)
        AND (min_leads IS NULL OR min_leads >= 1)
        AND (max_leads IS NULL OR min_leads IS NULL OR max_leads >= min_leads)
      )
  `);

  await knex.schema.alterTable("subscription_orders", (table) => {
    table.string("order_type", 12).notNullable().defaultTo("subscription");
    table.uuid("property_id").nullable().references("id").inTable("properties").onDelete("RESTRICT");
    table.integer("leads").nullable();
    table.integer("price_per_lead").nullable();
    table.integer("listings").nullable().alter();
    table.integer("months").nullable().alter();
    table.integer("price_per_listing_month").nullable().alter();
    table.index(["property_id"], PROPERTY_INDEX);
  });
  await knex.raw(`
    ALTER TABLE subscription_orders
      DROP CONSTRAINT ${QUANTITY_CHECK},
      ADD CONSTRAINT ${TYPE_CHECK} CHECK (order_type IN ('subscription','lead_pack')),
      ADD CONSTRAINT ${QUANTITY_CHECK} CHECK (
        (order_type = 'subscription' AND listings >= 1 AND months >= 1)
        OR (order_type = 'lead_pack' AND leads >= 1 AND property_id IS NOT NULL)
      )
  `);
};
