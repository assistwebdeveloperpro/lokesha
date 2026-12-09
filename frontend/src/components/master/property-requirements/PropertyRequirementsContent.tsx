"use client";

import { ClipboardList } from "lucide-react";
import ListPagination from "@/components/shared/ui/ListPagination";
import PropertyRequirementsEmptyState from "./PropertyRequirementsEmptyState";
import PropertyRequirementsFilterBar from "./PropertyRequirementsFilterBar";
import PropertyRequirementsTable from "./PropertyRequirementsTable";
import PropertyRequirementsTableSkeleton from "./PropertyRequirementsTableSkeleton";
import { DEFAULT_REQUIREMENT_FILTERS, PROPERTY_REQUIREMENTS_PAGE_SIZE } from "./propertyRequirementsShared";
import { usePropertyRequirements } from "./usePropertyRequirements";

export default function PropertyRequirementsContent() {
  const { requirements, total, page, filters, isLoading, error, applyFilters, changePage, reload } =
    usePropertyRequirements();
  const isFiltered = Object.keys(DEFAULT_REQUIREMENT_FILTERS).some(
    (key) => filters[key as keyof typeof filters] !== DEFAULT_REQUIREMENT_FILTERS[key as keyof typeof filters],
  );

  return (
    <div className="w-full px-0 py-0 sm:px-6 lg:px-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="bg-linear-to-r-navy-blue flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-md">
            <ClipboardList className="h-5 w-5" strokeWidth={1.75} aria-hidden />
          </span>
          <div>
            <h1 className="font-display text-lg font-bold text-slate-800 sm:text-xl">Property Requirements</h1>
            <p className="text-xs text-slate-500 sm:text-sm">Requirements shared by users from the property search page</p>
          </div>
        </div>
        {!isLoading && !error ? (
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold sm:px-3.5 sm:py-1.5 sm:text-sm text-sky-700 ring-1 ring-sky-200">
            {total} {total === 1 ? "requirement" : "requirements"}
          </span>
        ) : null}
      </header>

      <PropertyRequirementsFilterBar applied={filters} onApply={applyFilters} />

      <section className="mt-6" aria-live="polite">
        {isLoading ? (
          <PropertyRequirementsTableSkeleton />
        ) : error ? (
          <div className="flex flex-col items-center rounded-2xl border border-slate-200/90 bg-white px-6 py-14 text-center shadow-sm">
            <p className="text-sm font-medium text-red-600" role="alert">
              {error}
            </p>
            <button
              type="button"
              onClick={reload}
              className="bg-linear-to-r-navy-blue mt-5 min-h-10 cursor-pointer rounded-xl px-6 text-sm font-semibold text-white shadow-md"
            >
              Try again
            </button>
          </div>
        ) : requirements.length === 0 ? (
          <PropertyRequirementsEmptyState isFiltered={isFiltered} />
        ) : (
          <>
            <PropertyRequirementsTable requirements={requirements} />
            <ListPagination
              page={page}
              pageSize={PROPERTY_REQUIREMENTS_PAGE_SIZE}
              total={total}
              onPageChange={changePage}
            />
          </>
        )}
      </section>
    </div>
  );
}
