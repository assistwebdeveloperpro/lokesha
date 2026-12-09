import { describe, expect, it } from "vitest";
import {
  INITIAL_ADDRESS_LOCATION,
  INITIAL_AMENITIES,
  INITIAL_PRICING_OTHERS,
  INITIAL_PROPERTY_DETAILS,
} from "../state/postPropertyInitialValues";
import {
  hasAddressLocationErrors,
  hasPricingOthersErrors,
  validateAddressLocation,
  validateAmenities,
  validatePricingOthers,
  validatePropertyDetails,
} from "../config/postPropertyForm.shared";

const validAddress = {
  ...INITIAL_ADDRESS_LOCATION,
  projectName: "Green Heights",
  city: "Bengaluru",
  locality: "Indiranagar",
  pinCode: "560038",
  propertyDescription: "Spacious corner flat",
};

describe("validateAddressLocation", () => {
  it("passes a complete address", () => {
    expect(hasAddressLocationErrors(validateAddressLocation(validAddress))).toBe(false);
  });

  it("reports every missing required field", () => {
    expect(validateAddressLocation(INITIAL_ADDRESS_LOCATION)).toEqual({
      projectName: "Please enter the name of society, building, or project name",
      city: "Please select city",
      locality: "Please select locality",
      pinCode: "Please enter pin code",
      propertyDescription: "Please enter property description",
    });
  });

  it("skips the project name when it is optional", () => {
    const errors = validateAddressLocation(
      { ...validAddress, projectName: "" },
      { projectNameOptional: true },
    );

    expect(errors).toEqual({});
  });

  it("rejects a pin code that is not 6 digits", () => {
    expect(validateAddressLocation({ ...validAddress, pinCode: "12345" })).toEqual({
      pinCode: "Pin code must be 6 digits",
    });
  });
});

describe("validatePricingOthers for rent", () => {
  const validRent = {
    ...INITIAL_PRICING_OTHERS,
    monthlyRent: "25,000",
    noticePeriod: "2",
    depositAmount: "50,000",
  };

  it("passes complete rent pricing", () => {
    const errors = validatePricingOthers(validRent, "rent-lease", "residential", "");

    expect(hasPricingOthersErrors(errors)).toBe(false);
  });

  it("asks for the required amounts", () => {
    expect(
      validatePricingOthers(INITIAL_PRICING_OTHERS, "rent-lease", "residential", ""),
    ).toEqual({
      monthlyRent: "Please enter monthly rent",
      noticePeriod: "Please enter notice period",
      depositAmount: "Please enter deposit amount",
    });
  });

  it("rejects a notice period outside 0 to 60 whole months", () => {
    const message = "Notice period must be between 0 and 60 months";

    expect(
      validatePricingOthers({ ...validRent, noticePeriod: "61" }, "rent-lease", "residential", "")
        .noticePeriod,
    ).toBe(message);
    expect(
      validatePricingOthers({ ...validRent, noticePeriod: "1.5" }, "rent-lease", "residential", "")
        .noticePeriod,
    ).toBe(message);
  });

  it("rejects an amount above the backend maximum", () => {
    const errors = validatePricingOthers(
      { ...validRent, monthlyRent: "100000000000000" },
      "rent-lease",
      "residential",
      "",
    );

    expect(errors.monthlyRent).toBe("Please enter a valid monthly rent");
  });
});

describe("validatePricingOthers for sale", () => {
  it("asks for expected price and booking amount", () => {
    expect(validatePricingOthers(INITIAL_PRICING_OTHERS, "sale", "land", "")).toEqual({
      expectedPrice: "Please enter expected price",
      bookingAmount: "Please enter booking amount",
    });
  });

  it("accepts comma formatted amounts", () => {
    const errors = validatePricingOthers(
      { ...INITIAL_PRICING_OTHERS, expectedPrice: "45,00,000", bookingAmount: "1,00,000" },
      "sale",
      "land",
      "",
    );

    expect(errors).toEqual({});
  });
});

describe("validatePropertyDetails carpet or super built up area", () => {
  const options = { propertyType: "commercial" as const };
  const validate = (update: Partial<typeof INITIAL_PROPERTY_DETAILS>) =>
    validatePropertyDetails({ ...INITIAL_PROPERTY_DETAILS, ...update }, options);

  it("defaults both area types to sq ft", () => {
    expect(INITIAL_PROPERTY_DETAILS.carpetAreaType).toBe("sq-ft");
    expect(INITIAL_PROPERTY_DETAILS.superBuildUpType).toBe("sq-ft");
  });

  it("requires at least one of the two areas", () => {
    const errors = validate({});

    expect(errors.carpetAreaNumber).toBe("Provide either carpet area or super built up area");
    expect(errors.superBuildUpNumber).toBe("Provide either carpet area or super built up area");
  });

  it("accepts carpet area alone", () => {
    const errors = validate({ carpetAreaNumber: "1200" });

    expect(errors.carpetAreaNumber).toBeUndefined();
    expect(errors.superBuildUpNumber).toBeUndefined();
  });

  it("accepts super built up area alone", () => {
    const errors = validate({ superBuildUpNumber: "1500" });

    expect(errors.carpetAreaNumber).toBeUndefined();
    expect(errors.superBuildUpNumber).toBeUndefined();
  });

  it("rejects an invalid value in the filled area", () => {
    expect(validate({ carpetAreaNumber: "0" }).carpetAreaNumber).toBe(
      "Please enter a valid carpet area",
    );
    expect(validate({ superBuildUpNumber: "-5" }).superBuildUpNumber).toBe(
      "Please enter a valid super built-up area",
    );
  });

  it("requires a type for the filled area", () => {
    expect(validate({ carpetAreaNumber: "1200", carpetAreaType: "" }).carpetAreaType).toBe(
      "Please select carpet area type",
    );
    expect(
      validate({ superBuildUpNumber: "1500", superBuildUpType: "" }).superBuildUpType,
    ).toBe("Please select super build up type");
  });
});

describe("validateAmenities", () => {
  const context = { listingType: "sale" as const };
  const requiredKeys = ["status", "amenities"];

  it("requires status and amenities for a residential listing", () => {
    const errors = validateAmenities(INITIAL_AMENITIES, "residential", context);

    expect(Object.keys(errors)).toEqual(expect.arrayContaining(requiredKeys));
  });

  it("requires a furnishing item once a furnished status is chosen", () => {
    const errors = validateAmenities(
      { ...INITIAL_AMENITIES, status: "furnished" },
      "residential",
      context,
    );

    expect(errors.furnishing).toBeDefined();
  });

  it("skips status, furnishing and amenities errors when optional", () => {
    const errors = validateAmenities(INITIAL_AMENITIES, "residential", {
      ...context,
      optionalAmenities: true,
    });

    expect(errors.status).toBeUndefined();
    expect(errors.furnishing).toBeUndefined();
    expect(errors.amenities).toBeUndefined();
  });

  it("skips the furnishing item error when optional", () => {
    const errors = validateAmenities(
      { ...INITIAL_AMENITIES, status: "furnished" },
      "residential",
      { ...context, optionalAmenities: true },
    );

    expect(errors.furnishing).toBeUndefined();
  });

  it("still validates other fields when optional", () => {
    const errors = validateAmenities(
      { ...INITIAL_AMENITIES, carParkingAvailable: true },
      "residential",
      { ...context, optionalAmenities: true },
    );

    expect(errors.carParking).toBeDefined();
  });

  it("rejects open sides above 4", () => {
    const errors = validateAmenities(
      { ...INITIAL_AMENITIES, openSides: "5" },
      "plot",
      { listingType: "sale", subType: "residential-plot" },
    );

    expect(errors.openSides).toBe("Open sides must be between 1 and 4");
  });

  it("accepts open sides from 1 to 4", () => {
    const errors = validateAmenities(
      { ...INITIAL_AMENITIES, openSides: "3", facing: "East" },
      "plot",
      { listingType: "sale", subType: "residential-plot" },
    );

    expect(errors.openSides).toBeUndefined();
  });
});
