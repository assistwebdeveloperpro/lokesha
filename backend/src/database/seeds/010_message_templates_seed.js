const OTP_EMAIL_CONTENT = [
  "Hello {{user_name}},",
  "",
  "Your Lokesha platform verification code is: {{otp}}",
  "This code is valid for 5 minutes. Please do not share it with anyone.",
  "",
  "If you did not request this code, you can safely ignore this email.",
].join("\n");

const TEMPLATES = [
  {
    channel: "email",
    template_type: "OTP_VERIFICATION",
    name: "OTP Verification",
    description: "Sent with the one time code when a user signs in or verifies their email.",
    regarding: "Your Lokesha verification code",
    content: OTP_EMAIL_CONTENT,
    sequence: 1,
    system_key: "otp_verification",
  },
];

/** @param {import('knex').Knex} knex */
exports.seed = async function seed(knex) {
  await knex("message_delivery_settings").insert({ id: 1 }).onConflict("id").ignore();

  // Existing rows are kept so admin edits survive a re-run
  await knex("message_templates").insert(TEMPLATES).onConflict(["channel", "template_type"]).ignore();
};
