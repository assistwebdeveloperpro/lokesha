import {
  SUB_TYPES_BY_PROPERTY_TYPE,
  type PricingOthersValues,
  type PropertyTypeId,
} from "../config/postPropertyForm.shared";
import type {
  AvailableSizeRow,
  ProjectDetailsValues,
} from "@/components/master/post-property/postPropertyProjectDetails";
import type { BuilderConfig } from "./builderConfig";

export type BuilderFieldErrors = Partial<
  Record<"assuredReturn" | "bhkAreas" | "availableSizes", string>
>;

export function validateBuilderPricing(
  pricing: PricingOthersValues,
  config: BuilderConfig,
): BuilderFieldErrors {
  if (!config.showAssuredReturn || !pricing.assuredReturn.trim()) {
    return {};
  }

  const percent = Number(pricing.assuredReturn);
  if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
    return { assuredReturn: "Assured return must be between 0 and 100" };
  }
  return {};
}

// Rows with nothing filled in are not sent, so they do not count as a size
export const isAvailableSizeFilled = (row: AvailableSizeRow) =>
  Boolean(row.bhk || row.size.trim() || (row.sizeMax ?? "").trim() || row.price.trim());

// Max alone is not allowed, and max cannot be below min
export function getSizeRangeError(row: Pick<AvailableSizeRow, "size" | "sizeMax">): string {
  const min = row.size.trim();
  const max = (row.sizeMax ?? "").trim();

  if (!max) return "";
  if (!min) return "Enter min size before max size";
  return Number(max) < Number(min) ? "Max size cannot be less than min size" : "";
}

// Every sub type needs at least one size; a row without unit type belongs to the first sub type
export function validateAvailableSizes(
  project: ProjectDetailsValues,
  propertyType: PropertyTypeId,
  subTypes: string[],
): BuilderFieldErrors {
  const missing = subTypes.flatMap((subType, index) => {
    const unitType =
      SUB_TYPES_BY_PROPERTY_TYPE[propertyType]?.find((option) => option.id === subType)?.label ?? "";
    const hasSize = project.availableSizes.some(
      (row) =>
        isAvailableSizeFilled(row) && (row.unitType === unitType || (!row.unitType && index === 0)),
    );

    return hasSize ? [] : [unitType || subType];
  });

  if (missing.length > 0) {
    return { availableSizes: `Please add at least one size for: ${missing.join(", ")}` };
  }

  const rangeError = project.availableSizes.map(getSizeRangeError).find(Boolean);
  return rangeError ? { availableSizes: rangeError } : {};
}
