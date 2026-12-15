import type { DropdownOption } from "@/components/shared/CustomDropdown";
import {
  CONSTRUCTION_STATUS_OPTIONS,
  PROPERTY_TYPES,
  SUB_TYPES_BY_PROPERTY_TYPE,
  type PropertyTypeId,
} from "@/components/shared/post-property/config/postPropertyForm.shared";
import type { FilterOption } from "@/components/landing/property-search/searchFilterOptions";
import type { PropertyRequirementPayload } from "@/services/landing/propertySearch.service";

export const REQUIREMENT_DESCRIPTION_MAX_LENGTH = 250;

const MOBILE_PATTERN = /^[0-9]{10}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_NAME_LENGTH = 3;

export type RequirementListingType = PropertyRequirementPayload["listingType"];
export type RequirementSubmittedAs = NonNullable<PropertyRequirementPayload["submittedAs"]>;

export type RequirementFormValues = {
  listingType: RequirementListingType;
  city: string;
  localities: string[];
  propertyType: PropertyTypeId | "";
  subTypes: string[];
  budgetMin: string;
  budgetMax: string;
  constructionStatus: string;
  bedrooms: string;
  areaMin: string;
  areaMax: string;
  description: string;
  submittedAs: RequirementSubmittedAs | "";
  name: string;
  email: string;
  mobile: string;
  whatsappUpdates: boolean;
  agreed: boolean;
};

export type RequirementFormErrors = Partial<
  Record<
    "localities" | "budget" | "area" | "description" | "submittedAs" | "name" | "email" | "mobile" | "agreed",
    string
  >
>;

export const LISTING_TYPE_OPTIONS: { value: RequirementListingType; label: string }[] = [
  { value: "sale", label: "Buy" },
  { value: "rent-lease", label: "Rent" },
];

export const SUBMITTED_AS_OPTIONS: { value: RequirementSubmittedAs; label: string }[] = [
  { value: "buyer_owner_tenant", label: "Buyer / Owner / Tenant" },
  { value: "agent", label: "Agent" },
  { value: "builder", label: "Builder" },
];

export const PROPERTY_TYPE_OPTIONS: DropdownOption[] = PROPERTY_TYPES.map(({ id, label }) => ({
  value: id,
  label,
}));

export const CONSTRUCTION_STATUS_DROPDOWN_OPTIONS: DropdownOption[] = CONSTRUCTION_STATUS_OPTIONS.map(
  ({ id, label }) => ({ value: id, label }),
);

const MAX_BEDROOM_OPTION = 5;

export const BEDROOM_OPTIONS: DropdownOption[] = Array.from({ length: MAX_BEDROOM_OPTION }, (_, index) => {
  const count = index + 1;
  return { value: String(count), label: count === MAX_BEDROOM_OPTION ? `${count}+ BHK` : `${count} BHK` };
});

export const hasBedroomsField = (propertyType: PropertyTypeId | ""): boolean => propertyType === "residential";

export function getSubTypeOptions(propertyType: PropertyTypeId | ""): FilterOption[] {
  if (!propertyType) return [];
  return (SUB_TYPES_BY_PROPERTY_TYPE[propertyType] ?? []).map(({ id, label }) => ({ value: id, label }));
}

export function createInitialValues(city: string): RequirementFormValues {
  return {
    listingType: "sale",
    city,
    localities: [],
    propertyType: "",
    subTypes: [],
    budgetMin: "",
    budgetMax: "",
    constructionStatus: "",
    bedrooms: "",
    areaMin: "",
    areaMax: "",
    description: "",
    submittedAs: "",
    name: "",
    email: "",
    mobile: "",
    whatsappUpdates: false,
    agreed: false,
  };
}

const toNumberOrNull = (value: string): number | null => (value.trim() ? Number(value) : null);

function validateRange(min: string, max: string): string | null {
  const low = toNumberOrNull(min);
  const high = toNumberOrNull(max);
  return low !== null && high !== null && high < low ? "Max must not be less than min" : null;
}

// Contact details are only asked from a visitor who is not logged in
export function validateRequirement(values: RequirementFormValues, isLoggedIn: boolean): RequirementFormErrors {
  const errors: RequirementFormErrors = {};

  if (values.localities.length === 0) errors.localities = "Select a locality";

  if (!values.budgetMin.trim() || !values.budgetMax.trim()) {
    errors.budget = "Enter your minimum and maximum budget";
  } else {
    const budgetError = validateRange(values.budgetMin, values.budgetMax);
    if (budgetError) errors.budget = budgetError;
  }

  const areaError = validateRange(values.areaMin, values.areaMax);
  if (areaError) errors.area = areaError;

  if (!values.description.trim()) errors.description = "Describe your requirement";

  if (isLoggedIn) return errors;

  if (!values.submittedAs) errors.submittedAs = "Select who you are";
  if (values.name.trim().length < MIN_NAME_LENGTH) errors.name = "Name must be at least 3 characters";
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Enter a valid email id";
  if (!MOBILE_PATTERN.test(values.mobile)) errors.mobile = "Mobile number must be 10 digits";
  if (!values.agreed) errors.agreed = "Please accept the terms to continue";

  return errors;
}

// The property type is optional on the page, so it falls back to residential
export function toRequirementPayload(values: RequirementFormValues): PropertyRequirementPayload {
  return {
    listingType: values.listingType,
    propertyType: values.propertyType || "residential",
    city: values.city,
    localities: values.localities,
    subTypes: values.subTypes,
    budgetMin: toNumberOrNull(values.budgetMin),
    budgetMax: toNumberOrNull(values.budgetMax),
    constructionStatus: values.constructionStatus || null,
    bedrooms: hasBedroomsField(values.propertyType) ? toNumberOrNull(values.bedrooms) : null,
    areaMin: toNumberOrNull(values.areaMin),
    areaMax: toNumberOrNull(values.areaMax),
    submittedAs: values.submittedAs || null,
    whatsappUpdates: values.whatsappUpdates,
    requirement: values.description.trim(),
  };
}
