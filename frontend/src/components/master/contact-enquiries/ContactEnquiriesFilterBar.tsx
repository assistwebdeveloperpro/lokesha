"use client";

import { Filter, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  CONTACT_ENQUIRY_SEARCH_MIN_CHARS,
  DEFAULT_CONTACT_ENQUIRY_FILTERS,
  type ContactEnquiryFilters,
} from "./contactEnquiriesShared";

type ContactEnquiriesFilterBarProps = {
  applied: ContactEnquiryFilters;
  onApply: (filters: ContactEnquiryFilters) => void;
};

type TextFilters = Pick<ContactEnquiryFilters, "search" | "city">;

const TEXT_DEBOUNCE_MS = 400;

const fieldClassName =
  "w-full min-h-10 appearance-none rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-xs font-medium sm:min-h-11 sm:px-3.5 sm:py-2.5 sm:text-sm text-slate-900 shadow-sm transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20";

const labelClassName = "mb-1.5 block text-[13px] font-semibold text-slate-700 sm:text-[15px]";

export default function ContactEnquiriesFilterBar({ applied, onApply }: ContactEnquiriesFilterBarProps) {
  const [text, setText] = useState<TextFilters>({ search: applied.search, city: applied.city });
  const trimmed: TextFilters = { search: text.search.trim(), city: text.city.trim() };
  const isSearchTooShort = trimmed.search.length > 0 && trimmed.search.length < CONTACT_ENQUIRY_SEARCH_MIN_CHARS;
  const isFiltered =
    text.search !== "" ||
    text.city !== "" ||
    applied.dateFrom !== DEFAULT_CONTACT_ENQUIRY_FILTERS.dateFrom ||
    applied.dateTo !== DEFAULT_CONTACT_ENQUIRY_FILTERS.dateTo;

  useEffect(() => {
    const isUnchanged = trimmed.search === applied.search && trimmed.city === applied.city;
    if (isSearchTooShort || isUnchanged) return;

    const timer = setTimeout(() => onApply({ ...applied, ...trimmed }), TEXT_DEBOUNCE_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trimmed.search, trimmed.city, isSearchTooShort, applied, onApply]);

  const handleClear = () => {
    setText({ search: "", city: "" });
    onApply(DEFAULT_CONTACT_ENQUIRY_FILTERS);
  };

  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-linear-to-br from-white via-slate-50/80 to-sky-50/40 p-3 sm:mt-6 sm:p-5 shadow-[0_1px_3px_rgba(15,23,42,.06),0_8px_24px_rgba(15,23,42,.04)]">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="bg-linear-to-r-navy-blue flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-md">
          <Filter className="h-4 w-4" aria-hidden />
        </span>
        <div>
          <h2 className="font-display text-base font-bold text-slate-900 sm:text-lg">Filters</h2>
          <p className="text-xs text-slate-500 sm:text-sm">Narrow enquiries by contact, city, or date</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="min-w-0 sm:col-span-2 lg:col-span-1">
          <label htmlFor="enquiries-filter-search" className={labelClassName}>
            Search
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden
            />
            <input
              id="enquiries-filter-search"
              type="search"
              value={text.search}
              onChange={(event) => setText((current) => ({ ...current, search: event.target.value }))}
              placeholder="Search Name, Email, Phone, Message"
              className={`${fieldClassName} pl-10 sm:pl-10`}
              autoComplete="off"
            />
          </div>
          {isSearchTooShort ? (
            <p className="mt-1.5 text-xs text-slate-500">
              Type at least {CONTACT_ENQUIRY_SEARCH_MIN_CHARS} characters to search.
            </p>
          ) : null}
        </div>
        <div className="min-w-0">
          <label htmlFor="enquiries-filter-city" className={labelClassName}>
            City
          </label>
          <input
            id="enquiries-filter-city"
            type="text"
            value={text.city}
            onChange={(event) => setText((current) => ({ ...current, city: event.target.value }))}
            placeholder="Enter city"
            className={fieldClassName}
            autoComplete="off"
          />
        </div>
        <div className="min-w-0">
          <label htmlFor="enquiries-filter-date-from" className={labelClassName}>
            From date
          </label>
          <input
            id="enquiries-filter-date-from"
            type="date"
            value={applied.dateFrom}
            max={applied.dateTo || undefined}
            onChange={(event) => onApply({ ...applied, dateFrom: event.target.value })}
            className={fieldClassName}
          />
        </div>
        <div className="min-w-0">
          <label htmlFor="enquiries-filter-date-to" className={labelClassName}>
            To date
          </label>
          <input
            id="enquiries-filter-date-to"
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
