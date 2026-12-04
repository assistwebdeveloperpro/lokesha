import { beforeEach, describe, expect, it, vi } from "vitest";
import { buildFreeListingsWelcome, loadFreeListingsWelcome } from "./freeListingsWelcome";

const mocks = vi.hoisted(() => ({ fetchListingCapacity: vi.fn() }));

vi.mock("@/services/shared/userSubscription.service", () => ({ fetchListingCapacity: mocks.fetchListingCapacity }));

describe("buildFreeListingsWelcome", () => {
  it("states how many free listings the user has", () => {
    expect(buildFreeListingsWelcome(2)).toBe("Welcome to Lokesha! You have 2 free listings.");
    expect(buildFreeListingsWelcome(1)).toBe("Welcome to Lokesha! You have 1 free listing.");
  });

  it("says nothing when there are no listings left", () => {
    expect(buildFreeListingsWelcome(0)).toBeNull();
  });
});

describe("loadFreeListingsWelcome", () => {
  beforeEach(() => {
    mocks.fetchListingCapacity.mockReset();
  });

  it("reads the remaining listings of the account", async () => {
    mocks.fetchListingCapacity.mockResolvedValue({ remainingListings: 2 });

    await expect(loadFreeListingsWelcome("token")).resolves.toBe("Welcome to Lokesha! You have 2 free listings.");
    expect(mocks.fetchListingCapacity).toHaveBeenCalledWith("token");
  });

  it("shows nothing when the lookup fails", async () => {
    mocks.fetchListingCapacity.mockRejectedValue(new Error("network"));

    await expect(loadFreeListingsWelcome("token")).resolves.toBeNull();
  });
});
