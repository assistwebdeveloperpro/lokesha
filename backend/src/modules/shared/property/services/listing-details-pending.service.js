const listingEmailRepository = require("../repositories/listing-email.repository");
const { SYSTEM_TEMPLATE_KEYS } = require("../../message-templates/constants/message-templates.constants");
const { sendListingEmail } = require("../../../../utils/listing-email");

const BATCH_SIZE = 100;
const HOUR_MS = 60 * 60 * 1000;
const PENDING_AFTER_MS = 24 * HOUR_MS;
const INTERVAL_MS = 24 * HOUR_MS;
const STARTUP_DELAY_MS = 60 * 1000;

// Drafts older than a day get one reminder, the marker keeps it from repeating even when no mail could be sent
async function runListingDetailsPending(now = new Date()) {
  const cutoff = new Date(now.getTime() - PENDING_AFTER_MS);
  const drafts = await listingEmailRepository.findDraftsPendingDetails(cutoff, BATCH_SIZE);

  let sent = 0;
  for (const draft of drafts) {
    try {
      await listingEmailRepository.markDetailsPendingNotified(draft);
      if (await sendListingEmail(SYSTEM_TEMPLATE_KEYS.LISTING_DETAILS_PENDING, draft.id)) sent += 1;
    } catch (error) {
      console.error(`Details pending job failed for property ${draft.id}:`, error.message);
    }
  }
  return { sent };
}

function scheduleListingDetailsPendingJob() {
  let isRunning = false;

  const run = async () => {
    if (isRunning) return;
    isRunning = true;
    try {
      const result = await runListingDetailsPending();
      if (result.sent > 0) console.log("Listing details pending:", JSON.stringify(result));
    } catch (error) {
      console.error("Listing details pending job failed:", error.message);
    } finally {
      isRunning = false;
    }
  };

  setTimeout(run, STARTUP_DELAY_MS).unref();
  return setInterval(run, INTERVAL_MS).unref();
}

module.exports = { runListingDetailsPending, scheduleListingDetailsPendingJob };
