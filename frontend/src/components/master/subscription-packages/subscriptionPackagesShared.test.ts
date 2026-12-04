import { describe, expect, it } from "vitest";
import type { SubscriptionPackage } from "@/services/master/adminSubscription.service";
import { formatRupees } from "@/lib/currency";
import {
  buildUpdateInput,
  formatChangeValue,
  parseRupees,
  toFormState,
  validatePackageForm,
} from "./subscriptionPackagesShared";

const standard: SubscriptionPackage = {
  id: "pkg-std",
  code: "standard",
  name: "Standard",
  displayTitle: "Standard Package",
  description: "Pick what you need.",
  benefits: ["Unlimited leads"],
  status: "active",
  displayOrder: 2,
  basePrice: 1000,
  gstPercent: 18,
  minAdditionalListings: 1,
  maxAdditionalListings: 50,
  minDurationMonths: 1,
  maxDurationMonths: 12,
  freeListingLimit: null,
  freeLeadLimit: null,
  freeValidityDays: null,
  createdAt: "2026-11-20T00:00:00.000Z",
  updatedAt: "2026-11-20T00:00:00.000Z",
};

const free: SubscriptionPackage = {
  ...standard,
  id: "pkg-free",
  code: "free",
  name: "Free",
  basePrice: 0,
  gstPercent: 0,
  maxAdditionalListings: 1,
  maxDurationMonths: 1,
  freeListingLimit: 2,
  freeLeadLimit: 2,
  freeValidityDays: 30,
};

describe("money helpers", () => {
  it("formats rupees with Indian grouping", () => {
    expect(formatRupees(1000)).toBe("₹1,000");
    expect(formatRupees(1180.5)).toBe("₹1,180.5");
    expect(formatRupees(0)).toBe("₹0");
    expect(formatRupees(123456)).toBe("₹1,23,456");
  });

  it("parses typed rupees as whole numbers only", () => {
    expect(parseRupees("1000")).toBe(1000);
    expect(parseRupees("1500.5")).toBeNull();
    expect(parseRupees("")).toBeNull();
    expect(parseRupees("abc")).toBeNull();
  });
});

describe("validatePackageForm", () => {
  it("accepts the stored values of every package", () => {
    expect(validatePackageForm(toFormState(standard), "standard")).toEqual({});
    expect(validatePackageForm(toFormState(free), "free")).toEqual({});
  });

  it("flags empty text, blank benefit points and a missing price", () => {
    const form = { ...toFormState(standard), name: " ", displayTitle: "", benefits: ["ok", " "], basePrice: "" };

    expect(validatePackageForm(form, "standard")).toMatchObject({
      name: expect.any(String),
      displayTitle: expect.any(String),
      benefits: expect.any(String),
      basePrice: expect.any(String),
    });
  });

  it("flags ranges and bounds on the paid package", () => {
    const form = {
      ...toFormState(standard),
      minAdditionalListings: "10",
      maxAdditionalListings: "5",
      gstPercent: "120",
      maxDurationMonths: "0",
    };
    const errors = validatePackageForm(form, "standard");

    expect(errors.maxAdditionalListings).toBe("Maximum listings cannot be less than minimum");
    expect(errors.gstPercent).toBeDefined();
    expect(errors.maxDurationMonths).toBeDefined();
  });

  it("checks only the free-grant settings on the Free package", () => {
    const form = { ...toFormState(free), freeListingLimit: "0", freeLeadLimit: "1.5", basePrice: "bad" };
    const errors = validatePackageForm(form, "free");

    expect(errors.freeListingLimit).toBeDefined();
    expect(errors.freeLeadLimit).toBeDefined();
    expect(errors.basePrice).toBeUndefined();
  });
});

describe("buildUpdateInput", () => {
  it("sends nothing when the form is unchanged", () => {
    expect(buildUpdateInput(standard, toFormState(standard))).toEqual({});
    expect(buildUpdateInput(free, toFormState(free))).toEqual({});
  });

  it("sends only the changed fields, with the price in rupees", () => {
    const form = { ...toFormState(standard), basePrice: "1500", name: " Standard Plus ", maxAdditionalListings: "60" };

    expect(buildUpdateInput(standard, form)).toEqual({
      name: "Standard Plus",
      basePrice: 1500,
      maxAdditionalListings: 60,
    });
  });

  it("detects a changed benefit list and a status change", () => {
    const form = { ...toFormState(standard), benefits: ["Unlimited leads", "Priority support"], status: "inactive" as const };

    expect(buildUpdateInput(standard, form)).toEqual({
      benefits: ["Unlimited leads", "Priority support"],
      status: "inactive",
    });
  });

  it("never sends paid-only fields for the Free package", () => {
    const form = { ...toFormState(free), freeListingLimit: "3", basePrice: "999", gstPercent: "5" };

    expect(buildUpdateInput(free, form)).toEqual({ freeListingLimit: 3 });
  });
});

describe("formatChangeValue", () => {
  it.each([
    ["basePrice", 1500, "₹1,500"],
    ["gstPercent", 18, "18%"],
    ["freeValidityDays", 30, "30 days"],
    ["isFeatured", true, "Yes"],
    ["status", "inactive", "Inactive"],
    ["benefits", ["A", "B"], "A • B"],
    ["benefits", [], "—"],
    ["freeLeadLimit", null, "—"],
    ["name", "Standard", "Standard"],
  ])("formats %s %j as %s", (field, value, expected) => {
    expect(formatChangeValue(field, value)).toBe(expected);
  });
});
