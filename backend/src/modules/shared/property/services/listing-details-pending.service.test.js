jest.mock("../repositories/listing-email.repository");
jest.mock("../../../../utils/listing-email", () => ({ sendListingEmail: jest.fn() }));

const repository = require("../repositories/listing-email.repository");
const { sendListingEmail } = require("../../../../utils/listing-email");
const { runListingDetailsPending, scheduleListingDetailsPendingJob } = require("./listing-details-pending.service");

const NOW = new Date("2026-12-20T10:00:00.000Z");
const HOUR_MS = 60 * 60 * 1000;

const draft = (id, extra = {}) => ({ id, listing_group_id: null, builder_project_id: null, ...extra });

beforeEach(() => {
  jest.resetAllMocks();
  repository.findDraftsPendingDetails.mockResolvedValue([]);
  repository.markDetailsPendingNotified.mockResolvedValue(undefined);
  sendListingEmail.mockResolvedValue(true);
  jest.spyOn(console, "error").mockImplementation(() => {});
});

describe("runListingDetailsPending", () => {
  it("looks for drafts older than 24 hours", async () => {
    await runListingDetailsPending(NOW);

    const [cutoff, limit] = repository.findDraftsPendingDetails.mock.calls[0];
    expect(cutoff).toEqual(new Date(NOW.getTime() - 24 * HOUR_MS));
    expect(limit).toBe(100);
  });

  it("emails each draft once and marks it notified", async () => {
    const drafts = [draft("p1"), draft("p2", { listing_group_id: "g1" })];
    repository.findDraftsPendingDetails.mockResolvedValue(drafts);

    const result = await runListingDetailsPending(NOW);

    expect(result).toEqual({ sent: 2 });
    expect(sendListingEmail).toHaveBeenCalledWith("listing_details_pending", "p1");
    expect(sendListingEmail).toHaveBeenCalledWith("listing_details_pending", "p2");
    expect(repository.markDetailsPendingNotified).toHaveBeenCalledWith(drafts[0]);
    expect(repository.markDetailsPendingNotified).toHaveBeenCalledWith(drafts[1]);
  });

  it("marks a draft before sending so a failure never repeats the mail", async () => {
    repository.findDraftsPendingDetails.mockResolvedValue([draft("p1")]);

    await runListingDetailsPending(NOW);

    expect(repository.markDetailsPendingNotified.mock.invocationCallOrder[0]).toBeLessThan(
      sendListingEmail.mock.invocationCallOrder[0]
    );
  });

  it("counts only mails that were actually sent", async () => {
    repository.findDraftsPendingDetails.mockResolvedValue([draft("p1"), draft("p2")]);
    sendListingEmail.mockResolvedValueOnce(false).mockResolvedValueOnce(true);

    expect(await runListingDetailsPending(NOW)).toEqual({ sent: 1 });
    expect(repository.markDetailsPendingNotified).toHaveBeenCalledTimes(2);
  });

  it("keeps going when one draft fails", async () => {
    repository.findDraftsPendingDetails.mockResolvedValue([draft("p1"), draft("p2")]);
    repository.markDetailsPendingNotified.mockRejectedValueOnce(new Error("db down"));

    expect(await runListingDetailsPending(NOW)).toEqual({ sent: 1 });
    expect(sendListingEmail).toHaveBeenCalledTimes(1);
    expect(sendListingEmail).toHaveBeenCalledWith("listing_details_pending", "p2");
    expect(console.error).toHaveBeenCalled();
  });

  it("does nothing when there are no drafts", async () => {
    expect(await runListingDetailsPending(NOW)).toEqual({ sent: 0 });
    expect(sendListingEmail).not.toHaveBeenCalled();
  });
});

describe("scheduleListingDetailsPendingJob", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("runs after the startup delay and then every day", async () => {
    const timer = scheduleListingDetailsPendingJob();

    await jest.advanceTimersByTimeAsync(60 * 1000);
    expect(repository.findDraftsPendingDetails).toHaveBeenCalledTimes(1);

    await jest.advanceTimersByTimeAsync(24 * HOUR_MS);
    expect(repository.findDraftsPendingDetails).toHaveBeenCalledTimes(2);

    clearInterval(timer);
  });

  it("logs a failed run instead of throwing", async () => {
    repository.findDraftsPendingDetails.mockRejectedValue(new Error("db down"));
    const timer = scheduleListingDetailsPendingJob();

    await jest.advanceTimersByTimeAsync(60 * 1000);

    expect(console.error).toHaveBeenCalledWith("Listing details pending job failed:", "db down");
    clearInterval(timer);
  });
});
