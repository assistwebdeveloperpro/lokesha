import { describe, expect, it } from "vitest";
import { formatRupees } from "./currency";

describe("formatRupees", () => {
  it("formats rupees with Indian grouping", () => {
    expect(formatRupees(1000)).toBe("₹1,000");
    expect(formatRupees(123456)).toBe("₹1,23,456");
    expect(formatRupees(0)).toBe("₹0");
  });

  it.each([[undefined], [null], [Number.NaN]])("shows a dash for %s", (value) => {
    expect(formatRupees(value)).toBe("—");
  });
});
