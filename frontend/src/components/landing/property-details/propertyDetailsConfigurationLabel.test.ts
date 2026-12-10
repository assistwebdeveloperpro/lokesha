import { describe, expect, it } from "vitest";
import { formatPropertyConfigurationLabel } from "./propertyDetailsConfigurationLabel";

describe("formatPropertyConfigurationLabel", () => {
  it("groups BHK numbers that share a unit type", () => {
    expect(
      formatPropertyConfigurationLabel(["2 BHK Flat/Apartment", "3 BHK Flat/Apartment"]),
    ).toBe("2, 3 BHK Flat/Apartment");
  });

  it("lists all BHK numbers first, then every unit type", () => {
    expect(
      formatPropertyConfigurationLabel([
        "2 BHK Flat/Apartment",
        "3 BHK Flat/Apartment",
        "4 BHK Villa",
      ]),
    ).toBe("2, 3, 4 BHK Flat/Apartment, Villa");
  });

  it("adds unit types without a BHK, including custom ones", () => {
    expect(
      formatPropertyConfigurationLabel([
        "4 BHK Flat/Apartment",
        "4 BHK Duplex",
        "5 BHK Powder Room",
        "Home Office",
      ]),
    ).toBe("4, 5 BHK Flat/Apartment, Duplex, Powder Room, Home Office");
  });

  it("keeps 6+ BHK labels", () => {
    expect(formatPropertyConfigurationLabel(["6+ BHK Duplex"])).toBe("6+ BHK Duplex");
  });

  it("collapses repeated BHK + unit type that only differ by size suffix", () => {
    expect(
      formatPropertyConfigurationLabel([
        "4 BHK Bungalow/Villa (225 sq ft)",
        "4 BHK Bungalow/Villa (265 sq ft)",
        "4 BHK Bungalow/Villa (325 sq ft)",
      ]),
    ).toBe("4 BHK Bungalow/Villa");
  });
});
