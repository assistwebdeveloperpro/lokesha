"use client";

import { Filter, RotateCcw, Search } from "lucide-react";
import type { CSSProperties, FormEvent } from "react";
import CustomDropdown, { type DropdownOption } from "@/components/shared/CustomDropdown";
import { getDropdownFilterStyle } from "@/components/shared/ui/filterWidth";
import {
  LAUNCH_PERIOD_OPTIONS,
  LISTED_BY_OPTIONS,
  POSSESSION_OPTIONS,
  PROPERTY_TYPE_OPTIONS,
  type LimelightFilters,
} from "./limelightShared";
import type { ProjectSelectionConfig } from "./projectSelectionConfig";

type LimelightFilterPanelProps = {
  filters: LimelightFilters;
  isLoading: boolean;
  config: ProjectSelectionConfig;
  onChange: (filters: LimelightFilters) => void;
  onSearch: () => void;
  onReset: () => void;
};

type TextKey = "keyword" | "city" | "locality";
type SelectKey = "propertyType" | "possessionStatus" | "listedBy" | "launchPeriod";

const COMPACT_CONTROL_CHROME = "3rem";
// Average glyph is narrower than the "0" the ch unit measures
const COMPACT_CHAR_WIDTH = 0.75;
// Listed by shows longer selected values (e.g. Lokesha Staff), so it gets extra room
const LISTED_BY_CHAR_WIDTH = 0.95;
const LISTED_BY_CONTROL_CHROME = "3.5rem";

const inputClassName =
  "w-full min-h-11 min-w-0 truncate rounded-xl border border-slate-200/90 bg-white px-3 py-2.5 text-base font-medium sm:px-3.5 sm:text-sm text-slate-900 shadow-sm transition placeholder:text-xs placeholder:font-normal placeholder:text-slate-400 sm:placeholder:text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20";

const TEXT_FIELDS: { key: TextKey; label: string; placeholder: string }[] = [
  { key: "keyword", label: "Search", placeholder: "Search project name, builder or listing number" },
  { key: "city", label: "City", placeholder: "e.g. Ahmedabad" },
  { key: "locality", label: "Locality", placeholder: "e.g. Bopal" },
];

const PRICE_FIELDS: { key: "priceMin" | "priceMax"; label: string; placeholder: string }[] = [
  { key: "priceMin", label: "Min price", placeholder: "Min" },
  { key: "priceMax", label: "Max price", placeholder: "Max" },
];

const SELECT_FIELDS: { key: SelectKey; label: string; options: DropdownOption[] }[] = [
  { key: "propertyType", label: "Property type", options: PROPERTY_TYPE_OPTIONS },
  { key: "possessionStatus", label: "Possession", options: POSSESSION_OPTIONS },
  { key: "listedBy", label: "Listed by", options: LISTED_BY_OPTIONS },
  { key: "launchPeriod", label: "Launched", options: LAUNCH_PERIOD_OPTIONS },
];

const isFieldEnabled = (key: SelectKey, config: ProjectSelectionConfig) => {
  if (config.hideProjectFilters && (key === "propertyType" || key === "possessionStatus")) return false;
  if (key === "propertyType") return !config.showCategoryTabs && !config.fixedCategory;
  if (key === "listedBy") return config.showListedByFilter;
  if (key === "launchPeriod") return Boolean(config.showLaunchPeriodFilter);
  return true;
};

export default function LimelightFilterPanel({
  filters,
  isLoading,
  config,
  onChange,
  onSearch,
  onReset,
}: LimelightFilterPanelProps) {
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSearch();
  };

  const selectFields = SELECT_FIELDS.filter(({ key }) => isFieldEnabled(key, config)).map((field) =>
    field.key === "listedBy" && config.listedByOptions ? { ...field, options: config.listedByOptions } : field
  );
  const hasOddSelects = selectFields.length % 2 === 1;

  return (
    <form
      onSubmit={handleSubmit}
      className="overflow-hidden rounded-2xl border border-slate-200/80 bg-linear-to-br from-white via-slate-50/80 to-sky-50/40 p-3.5 shadow-[0_1px_3px_rgba(15,23,42,.06),0_8px_24px_rgba(15,23,42,.04)] min-[420px]:p-4 sm:p-6 [&_label]:text-[13px] [&_label]:font-semibold sm:[&_label]:text-[15px]"
    >
      <div className="mb-4 flex items-center gap-3 border-b border-slate-200/70 pb-4 sm:mb-5 sm:border-b-0 sm:pb-0">
        <span className="bg-linear-to-r-navy-blue flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-md sm:h-9 sm:w-9">
          <Filter className="h-4 w-4" aria-hidden />
        </span>
        <div className="min-w-0">
          <h2 className="font-display text-base font-bold text-slate-900 sm:text-lg">
            Find {config.itemName ?? "Project"}s
          </h2>
          <p className="text-xs leading-snug text-slate-500 sm:text-sm">
            Only published {config.itemName ?? "project"}s can be added to {config.name}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-start sm:gap-4 xl:flex-nowrap xl:items-end">
        {TEXT_FIELDS.map(({ key, label, placeholder }) => (
          <div
            key={key}
            className={`min-w-0 ${key === "keyword" ? "min-[420px]:col-span-2 sm:min-w-96 sm:flex-2 xl:min-w-0" : "sm:w-auto sm:min-w-52 sm:flex-1 xl:min-w-0"}`}
          >
            <label htmlFor={`limelight-filter-${key}`} className="mb-1.5 block text-sm font-medium text-slate-700">
              {label}
            </label>
            <div className="relative">
              {key === "keyword" ? (
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden
                />
              ) : null}
              <input
                id={`limelight-filter-${key}`}
                type="text"
                value={filters[key]}
                maxLength={150}
                autoComplete="off"
                placeholder={key === "keyword" ? (config.searchPlaceholder ?? placeholder) : placeholder}
                onChange={(event) => onChange({ ...filters, [key]: event.target.value })}
                className={`${inputClassName} ${key === "keyword" ? "pl-10 sm:pl-10" : ""}`}
              />
            </div>
          </div>
        ))}

        {config.showPriceFilter
          ? PRICE_FIELDS.map(({ key, label, placeholder }) => (
              <div key={key} className="min-w-0 sm:w-auto sm:min-w-36 sm:flex-1 xl:min-w-0">
                <label htmlFor={`limelight-filter-${key}`} className="mb-1.5 block text-sm font-medium text-slate-700">
                  {label} (₹)
                </label>
                <input
                  id={`limelight-filter-${key}`}
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={filters[key]}
                  placeholder={placeholder}
                  onChange={(event) => onChange({ ...filters, [key]: event.target.value })}
                  className={inputClassName}
                />
              </div>
            ))
          : null}

        {selectFields.map(({ key, label, options }, index) => (
          <div
            key={key}
            className={`min-w-0 sm:w-(--filter-width) sm:max-w-full ${hasOddSelects && index === selectFields.length - 1 ? "min-[420px]:col-span-2" : ""}`}
            style={{ "--filter-width": getDropdownFilterStyle(
                label,
                options,
                key === "listedBy" ? LISTED_BY_CONTROL_CHROME : COMPACT_CONTROL_CHROME,
                key === "listedBy" ? LISTED_BY_CHAR_WIDTH : COMPACT_CHAR_WIDTH
              ).width } as CSSProperties}
          >
            <CustomDropdown
              id={`limelight-filter-${key}`}
              label={label}
              staticLabel
              variant="boxed"
              value={filters[key]}
              options={options}
              onChange={(next) => onChange({ ...filters, [key]: next })}
            />
          </div>
        ))}

        <div className="mt-2 grid grid-cols-2 gap-3 min-[420px]:col-span-2 sm:mt-1 sm:flex sm:w-full sm:justify-end xl:mt-0 xl:w-auto xl:shrink-0">
          <button
            type="button"
            onClick={onReset}
            disabled={isLoading}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-600 sm:px-4 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RotateCcw className="h-4 w-4" aria-hidden />
            Reset Filters
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="bg-linear-to-r-navy-blue inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-5 text-sm font-semibold text-white shadow-md transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Search className="h-4 w-4" aria-hidden />
            Search
          </button>
        </div>
      </div>
    </form>
  );
}
