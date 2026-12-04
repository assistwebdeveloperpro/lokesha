import { describe, expect, it } from "vitest";
import { DEFAULT_USER_FILTERS, describeAction, getUserStatus, isFiltered, toUsersQuery } from "./usersShared";

describe("toUsersQuery", () => {
  it("sends only the paging for the default filters", () => {
    expect(toUsersQuery(DEFAULT_USER_FILTERS, 1)).toEqual({ page: 1, limit: 10, search: undefined, package: undefined, status: undefined });
  });

  it("sends the chosen filters and the page", () => {
    expect(toUsersQuery({ search: "Asha", package: "standard", status: "active" }, 2)).toEqual({
      page: 2,
      limit: 10,
      search: "Asha",
      package: "standard",
      status: "active",
    });
  });
});

describe("isFiltered", () => {
  it("is false for the defaults and true when any filter is set", () => {
    expect(isFiltered(DEFAULT_USER_FILTERS)).toBe(false);
    expect(isFiltered({ ...DEFAULT_USER_FILTERS, search: "a" })).toBe(true);
    expect(isFiltered({ ...DEFAULT_USER_FILTERS, package: "free" })).toBe(true);
    expect(isFiltered({ ...DEFAULT_USER_FILTERS, status: "expired" })).toBe(true);
  });
});

describe("getUserStatus", () => {
  it("tells an active user from one with no running plan", () => {
    expect(getUserStatus({ hasActiveSubscription: true }).label).toBe("Active");
    expect(getUserStatus({ hasActiveSubscription: false }).label).toBe("No active plan");
  });
});

describe("describeAction", () => {
  it("describes granted listings", () => {
    expect(describeAction({ type: "grant", details: { additionalListings: 3, durationMonths: 2 } })).toEqual({
      title: "Listings granted",
      summary: "3 listings valid for 2 months",
    });
    expect(describeAction({ type: "grant", details: { additionalListings: 1, durationMonths: 1 } }).summary).toBe("1 listing valid for 1 month");
  });

  it("describes an extension with the new end date in IST", () => {
    expect(describeAction({ type: "extend", details: { months: 1, expiresAt: "2027-01-20T10:00:00.000Z" } })).toEqual({
      title: "Subscription extended",
      summary: "1 month added, now ends 20 Jan 2027",
    });
  });

  it("describes a refund with the amount, the covered listings and the credit note", () => {
    expect(describeAction({ type: "refund", details: { amount: 7080, coveredListings: 3, creditNoteNumber: "LOK-CN/2026-27/000001" } })).toEqual({
      title: "Order refunded",
      summary: "₹7,080 returned, 3 listings were covered, credit note LOK-CN/2026-27/000001",
    });
    expect(describeAction({ type: "refund", details: { amount: 1180, coveredListings: 1, creditNoteNumber: null } }).summary).toBe(
      "₹1,180 returned, 1 listing were covered",
    );
  });
});
