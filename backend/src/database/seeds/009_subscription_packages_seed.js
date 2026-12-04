const PACKAGES = [
  {
    code: "free",
    name: "Free",
    display_title: "Free Package",
    description:
      "Start listing your properties at no cost. Every Lokesha account receives two complimentary property listings to reach genuine buyers and tenants.",
    benefits: [
      "2 complimentary property listings",
      "Each listing stays live for 30 days",
      "Up to 2 buyer or tenant leads per listing",
    ],
    display_order: 1,
    base_price: 0,
    gst_percent: 0,
    min_additional_listings: 1,
    max_additional_listings: 1,
    min_duration_months: 1,
    max_duration_months: 1,
    free_listing_limit: 2,
    free_lead_limit: 2,
    free_validity_days: 30,
  },
  {
    code: "standard",
    name: "Standard",
    display_title: "Standard Package",
    description:
      "Add more listing slots on top of your 2 free listings. Choose the number of additional listings and the duration, pay securely online and publish with confidence.",
    benefits: [
      "Additional listing slots on top of your 2 free listings",
      "Unlimited buyer and tenant leads on every listing",
      "Your existing free listings are upgraded to unlimited leads",
      "All listings share one expiry date",
    ],
    display_order: 2,
    base_price: 1000,
    gst_percent: 18,
    min_additional_listings: 1,
    max_additional_listings: 50,
    min_duration_months: 1,
    max_duration_months: 12,
    free_listing_limit: null,
    free_lead_limit: null,
    free_validity_days: null,
  },
];

/** @param {import('knex').Knex} knex */
exports.seed = async function seed(knex) {
  // Existing rows are kept so admin edits survive a re-run
  await knex("subscription_packages")
    .insert(PACKAGES.map((item) => ({ ...item, benefits: JSON.stringify(item.benefits) })))
    .onConflict("code")
    .ignore();

  // Placeholder business details, the accounts team fills the real values
  await knex("subscription_settings").insert({ id: 1 }).onConflict("id").ignore();
};
