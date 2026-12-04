const { calculatePrice } = require("./subscription-pricing.util");

const PRICE = { basePrice: 1000, gstPercent: 0 };

describe("calculatePrice", () => {
  it.each([
    [1, 1, 1000],
    [2, 1, 2000],
    [1, 2, 2000],
    [2, 2, 4000],
    [1, 10, 10000],
    [5, 2, 10000],
  ])("prices %i listing(s) for %i month(s) as the spec table", (additionalListings, durationMonths, subtotalAmount) => {
    expect(calculatePrice({ additionalListings, durationMonths, ...PRICE })).toEqual({
      subtotalAmount,
      gstAmount: 0,
      totalAmount: subtotalAmount,
    });
  });

  it("adds GST on top of the subtotal", () => {
    expect(calculatePrice({ additionalListings: 2, durationMonths: 2, basePrice: 1000, gstPercent: 18 })).toEqual({
      subtotalAmount: 4000,
      gstAmount: 720,
      totalAmount: 4720,
    });
  });

  it("follows a changed base price", () => {
    expect(calculatePrice({ additionalListings: 2, durationMonths: 3, basePrice: 1500, gstPercent: 0 }).totalAmount).toBe(9000);
  });

  it("rounds GST half up to the nearest unit", () => {
    expect(calculatePrice({ additionalListings: 1, durationMonths: 1, basePrice: 25, gstPercent: 18 }).gstAmount).toBe(5);
  });

  it.each([
    [{ additionalListings: 0, durationMonths: 1 }],
    [{ additionalListings: 1, durationMonths: 0 }],
    [{ additionalListings: 1.5, durationMonths: 1 }],
    [{ additionalListings: -1, durationMonths: 1 }],
    [{ additionalListings: "2", durationMonths: 1 }],
  ])("rejects invalid quantity %j", (input) => {
    expect(() => calculatePrice({ ...input, ...PRICE })).toThrow(RangeError);
  });

  it("rejects an invalid price or GST rate", () => {
    const base = { additionalListings: 1, durationMonths: 1 };
    expect(() => calculatePrice({ ...base, basePrice: 10.5, gstPercent: 18 })).toThrow(RangeError);
    expect(() => calculatePrice({ ...base, basePrice: -1, gstPercent: 18 })).toThrow(RangeError);
    expect(() => calculatePrice({ ...base, basePrice: 100, gstPercent: -5 })).toThrow(RangeError);
  });
});
