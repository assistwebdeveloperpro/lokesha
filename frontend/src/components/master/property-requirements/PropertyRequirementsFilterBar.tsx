"use client";

import { Filter, Search, X } from "lucide-react";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import CustomDropdown, { type DropdownOption } from "@/components/shared/CustomDropdown";
import { LEAD_LISTING_TYPE_OPTIONS } from "@/components/master/leads/leadsShared";
import { getDropdownFilterStyle } from "@/components/shared/ui/filterWidth";
import {
  DEFAULT_REQUIREMENT_FILTERS,
  getSubTypeOptions,
  REQUIREMENT_PROPERTY_TYPE_OPTIONS,
  REQUIREMENT_SEARCH_MIN_CHARS,
  type PropertyRequirementFilters,
} from "./propertyRequirementsShared";

type PropertyRequirementsFilterBarProps = {
  applied: PropertyRequirementFilters;
  onApply: (filters: PropertyRequirementFilters) => void;
};

type TextFilters = Pick<PropertyRequirementFilters, "search" | "city" | "locality">;

const TEXT_DEBOUNCE_MS = 400;

const fieldClassName =
  "w-full min-h-10 appearance-none rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-xs font-medium sm:min-h-11 sm:px-3.5 sm:py-2.5 sm:text-sm text-slate-900 shadow-sm transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20";

const labelClassName = "mb-1.5 block text-[13px] font-semibold text-slate-700 sm:text-[15px]";

export default function PropertyRequirementsFilterBar({ applied, onApply }: PropertyRequirementsFilterBarProps) {
  const [text, setText] = useState<TextFilters>({
    search: applied.search,
    city: applied.city,
    locality: applied.locality,
  });
  const trimmed: TextFilters = {
    search: text.search.trim(),
    city: text.city.trim(),
    locality: text.locality.trim(),
  };
  const isSearchTooShort = trimmed.search.length > 0 && trimmed.search.length < REQUIREMENT_SEARCH_MIN_CHARS;
  const subTypeOptions = useMemo(() => getSubTypeOptions(applied.propertyType), [applied.propertyType]);
  const isFiltered =
    text.search !== "" ||
    text.city !== "" ||
    text.locality !== "" ||
    Object.keys(DEFAULT_REQUIREMENT_FILTERS).some(
      (key) =>
        applied[key as keyof PropertyRequirementFilters] !==
        DEFAULT_REQUIREMENT_FILTERS[key as keyof PropertyRequirementFilters],
    );

  useEffect(() => {
    const isUnchanged =
      trimmed.search === applied.search && trimmed.city === applied.city && trimmed.locality === applied.locality;
    if (isSearchTooShort || isUnchanged) return;

    const timer = setTimeout(() => onApply({ ...applied, ...trimmed }), TEXT_DEBOUNCE_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trimmed.search, trimmed.city, trimmed.locality, isSearchTooShort, applied, onApply]);

  const handleClear = () => {
    setText({ search: "", city: "", locality: "" });
    onApply(DEFAULT_REQUIREMENT_FILTERS);
  };

  const renderDropdown = (
    key: "listingType" | "propertyType" | "subType",
    label: string,
    options: DropdownOption[],
    onChange: (value: string) => void,
  ) => (
    <div
      className="w-full min-w-0 sm:w-(--filter-width) sm:max-w-full [&_button]:text-xs sm:[&_button]:text-sm"
      style={{ "--filter-width": getDropdownFilterStyle(label, options).width } as CSSProperties}
    >
      <label htmlFor={`requirements-filter-${key}`} className={labelClassName}>
        {label}
      </label>
      <CustomDropdown
        id={`requirements-filter-${key}`}
        ariaLabel={label}
        variant="boxed"
        value={applied[key]}
        options={options}
        onChange={onChange}
      />
    </div>
  );

  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-linear-to-br from-white via-slate-50/80 to-sky-50/40 p-3 sm:mt-6 sm:p-5 shadow-[0_1px_3px_rgba(15,23,42,.06),0_8px_24px_rgba(15,23,42,.04)]">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="bg-linear-to-r-navy-blue flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-md">
          <Filter className="h-4 w-4" aria-hidden />
        </span>
        <div>
          <h2 className="font-display text-base font-bold text-slate-900 sm:text-lg">Filters</h2>
          <p className="text-xs text-slate-500 sm:text-sm">Narrow requirements by user, property, location, or date</p>
        </div>
      </div>

      <div className="flex flex-wrap items-start gap-3 sm:gap-4">
        <div className="min-w-0 w-full sm:min-w-72 sm:flex-1">
          <label htmlFor="requirements-filter-search" className={labelClassName}>
            Search
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden
            />
            <input
              id="requirements-filter-search"
              type="search"
              value={text.search}
              onChange={(event) => setText((current) => ({ ...current, search: event.target.value }))}
              placeholder="Search Name, Email, Phone, Requirement"
              className={`${fieldClassName} pl-10 sm:pl-10`}
              autoComplete="off"
            />
          </div>
          {isSearchTooShort ? (
            <p className="mt-1.5 text-xs text-slate-500">
              Type at least {REQUIREMENT_SEARCH_MIN_CHARS} characters to search.
            </p>
          ) : null}
        </div>

        {renderDropdown("listingType", "Listing type", LEAD_LISTING_TYPE_OPTIONS, (next) =>
          onApply({ ...applied, listingType: next }),
        )}
        {renderDropdown("propertyType", "Property type", REQUIREMENT_PROPERTY_TYPE_OPTIONS, (next) =>
          onApply({ ...applied, propertyType: next, subType: "all" }),
        )}
        {renderDropdown("subType", "Sub type", subTypeOptions, (next) => onApply({ ...applied, subType: next }))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="min-w-0">
          <label htmlFor="requirements-filter-city" className={labelClassName}>
            City
          </label>
          <input
            id="requirements-filter-city"
            type="text"
            value={text.city}
            onChange={(event) => setText((current) => ({ ...current, city: event.target.value }))}
            placeholder="Enter city"
            className={fieldClassName}
            autoComplete="off"
          />
        </div>
        <div className="min-w-0">
          <label htmlFor="requirements-filter-locality" className={labelClassName}>
            Locality
          </label>
          <input
            id="requirements-filter-locality"
            type="text"
            value={text.locality}
            onChange={(event) => setText((current) => ({ ...current, locality: event.target.value }))}
            placeholder="Enter locality"
            className={fieldClassName}
            autoComplete="off"
          />
        </div>
        <div className="min-w-0">
          <label htmlFor="requirements-filter-date-from" className={labelClassName}>
            From date
          </label>
          <input
            id="requirements-filter-date-from"
            type="date"
            value={applied.dateFrom}
            max={applied.dateTo || undefined}
            onChange={(event) => onApply({ ...applied, dateFrom: event.target.value })}
            className={fieldClassName}
          />
        </div>
        <div className="min-w-0">
          <label htmlFor="requirements-filter-date-to" className={labelClassName}>
            To date
          </label>
          <input
            id="requirements-filter-date-to"
            type="date"
            value={applied.dateTo}
            min={applied.dateFrom || undefined}
            onChange={(event) => onApply({ ...applied, dateTo: event.target.value })}
            className={fieldClassName}
          />
        </div>
      </div>

      {isFiltered ? (
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            <X className="h-4 w-4" aria-hidden />
            Clear filters
          </button>
        </div>
      ) : null}
    </div>
  );
}
