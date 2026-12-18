const SUPPORT_LINES = ["If you need any help, reply to this email or contact us at:", "📞 +91 6359329813"];

const DETAILS_PENDING_CONTENT = [
  "Hi {{recipient_name}},",
  "",
  "Your property requirement details are currently pending. You can complete them here:",
  "{{resume_url}}",
  "",
  "Use the above link to finish your listing.",
  "",
  ...SUPPORT_LINES,
  "",
  "Team Lokesha",
].join("\n");

const SUBMITTED_CONTENT = [
  "Hi {{recipient_name}},",
  "",
  'Thanks for listing with Lokesha! We have received the details of "{{property_title}}", and our team is giving your listing a quick review before it goes live.',
  "",
  "👉 What happens next?",
  "Once the review is complete, your property will be published on Lokesha, making it discoverable to people looking for their next home or investment.",
  "",
  "You can track the status of your listing here:",
  "{{manage_url}}",
  "",
  "Team Lokesha",
].join("\n");

const APPROVED_CONTENT = [
  "Hi {{recipient_name}},",
  "",
  "Great news! Your property listing has been approved and is now live on Lokesha. It is ready to be discovered by buyers and tenants looking for their next place.",
  "",
  "📍 Listing details",
  "Property: {{property_title}}",
  "Status: Live",
  "View your listing: {{property_url}}",
  "",
  "Keep an eye out for enquiries!",
  "",
  "⭐ Thank you for choosing Lokesha. Let's get your property noticed!",
  "",
  "Team Lokesha",
].join("\n");

const REJECTED_CONTENT = [
  "Hi {{recipient_name}},",
  "",
  'We reviewed your property submission "{{property_title}}" on Lokesha, but we could not approve it yet because some details need to be corrected or verified.',
  "",
  "📝 Reason: {{rejection_reason}}",
  "",
  "Don't worry! You can update the details and resubmit your listing for review:",
  "{{resume_url}}",
  "",
  "If you need any assistance, reply to this email or contact us at:",
  "📞 +91 6359329813",
  "",
  "Team Lokesha",
].join("\n");

const SPOTLIGHT_CONTENT = [
  "Hi {{recipient_name}},",
  "",
  '🤝 Your listing "{{property_title}}" is now in the spotlight on Lokesha! It is time for your property to get noticed and connect with the right people.',
  "",
  "View your listing: {{property_url}}",
  "",
  "Team Lokesha",
].join("\n");

const RESUBMITTED_CONTENT = [
  "Hi {{recipient_name}},",
  "",
  'Thanks for updating "{{property_title}}". We have received your corrected details and our team will review the listing again.',
  "",
  "You will get another email as soon as the review is complete. You can track the status here:",
  "{{manage_url}}",
  "",
  ...SUPPORT_LINES,
  "",
  "Team Lokesha",
].join("\n");

// Order decides the sequence numbers, so new rows are only ever appended
const TEMPLATES = [
  {
    template_type: "LISTING_DETAILS_PENDING",
    name: "Listing Details Pending",
    description: "Sent once when a listing stays in draft for more than 24 hours.",
    regarding: "📝 Your Listing is Almost Ready!",
    content: DETAILS_PENDING_CONTENT,
    system_key: "listing_details_pending",
  },
  {
    template_type: "LISTING_SUBMITTED",
    name: "Listing Submitted",
    description: "Sent when a listing is submitted for review.",
    regarding: "🎉 Your Property Is One Step Closer to Being Discovered!",
    content: SUBMITTED_CONTENT,
    system_key: "listing_submitted",
  },
  {
    template_type: "LISTING_APPROVED",
    name: "Listing Approved",
    description: "Sent when a listing is approved and published.",
    regarding: "🏡 Your Property Is Live on Lokesha!",
    content: APPROVED_CONTENT,
    system_key: "listing_approved",
  },
  {
    template_type: "LISTING_REJECTED",
    name: "Listing Rejected",
    description: "Sent when a listing is rejected, with the reason given by the admin.",
    regarding: "⚠️ Your Property Listing Needs Attention",
    content: REJECTED_CONTENT,
    system_key: "listing_rejected",
  },
  {
    template_type: "LISTING_SPOTLIGHT",
    name: "Listing Spotlight",
    description: "Sent when a listing is added to the Limelight section.",
    regarding: "✨ Your Property Is Now in the Spotlight!",
    content: SPOTLIGHT_CONTENT,
    system_key: "listing_spotlight",
  },
  {
    template_type: "LISTING_RESUBMITTED",
    name: "Listing Resubmitted",
    description: "Sent when a rejected listing is updated and submitted again.",
    regarding: "🔄 We Received Your Updated Listing",
    content: RESUBMITTED_CONTENT,
    system_key: "listing_resubmitted",
  },
];

/** @param {import('knex').Knex} knex */
exports.seed = async function seed(knex) {
  await knex("message_delivery_settings").insert({ id: 1 }).onConflict("id").ignore();

  // Numbering starts after the highest sequence so the (channel, sequence) unique key never clashes
  const { max } = await knex("message_templates").where({ channel: "email" }).max("sequence as max").first();
  const firstSequence = Number(max ?? 0) + 1;

  const rows = TEMPLATES.map((template, index) => ({
    ...template,
    channel: "email",
    sequence: firstSequence + index,
  }));

  // Existing rows are kept so admin edits survive a re-run
  await knex("message_templates").insert(rows).onConflict(["channel", "template_type"]).ignore();
};
