"use client";

import { ChevronDown, ChevronUp, ListChecks } from "lucide-react";
import { useMemo, useState } from "react";
import { useHeaderCity } from "@/components/shared/layout/city-selector/useHeaderCity";
import { useTopLocalities } from "../top-localities/useTopLocalities";
import { PropertyOptionsColumn } from "./PropertyOptionsColumn";
import { PropertyOptionsSkeleton } from "./PropertyOptionsSkeleton";
import { buildPropertyOptionsColumns, getOptionsTitle } from "./propertyOptionsContent";

const COLLAPSED_LIMIT = 5;

export function PropertyOptionsSection() {
  const city = useHeaderCity();
  const { localities, isLoading } = useTopLocalities(city);
  const [expandedCity, setExpandedCity] = useState<string | null>(null);
  const title = getOptionsTitle(city);

  const columns = useMemo(() => buildPropertyOptionsColumns(city, localities), [city, localities]);
  const isExpanded = expandedCity === city;
  const hasMore = columns.some((column) => column.options.length > COLLAPSED_LIMIT);
  const visibleColumns = columns
    .map((column) => ({
      ...column,
      options: isExpanded ? column.options : column.options.slice(0, COLLAPSED_LIMIT),
    }))
    .filter((column) => column.options.length > 0);

  const ToggleIcon = isExpanded ? ChevronUp : ChevronDown;

  return (
    <section aria-label={title} className="w-full">
      <div className="mx-auto w-full max-w-360 px-4 py-6 sm:px-6 lg:px-8">
        <header className="px-2">
          <h2 className="section-title flex min-w-0 items-center gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-500"
              aria-hidden
            >
              <ListChecks className="h-5 w-5" />
            </span>
            {title}
          </h2>
        </header>

        <div className="mt-5 px-2 pb-3" aria-busy={isLoading}>
          {isLoading ? (
            <PropertyOptionsSkeleton />
          ) : (
            <div className="flex gap-8 overflow-x-auto overscroll-x-contain scrollbar-none [&::-webkit-scrollbar]:hidden">
              {visibleColumns.map(({ id, title: columnTitle, options }) => (
                <PropertyOptionsColumn key={id} title={columnTitle} options={options} />
              ))}
            </div>
          )}

          {!isLoading && hasMore && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => setExpandedCity(isExpanded ? null : city)}
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-sky-600 ring-1 ring-sky-200 transition hover:bg-sky-50 hover:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              >
                {isExpanded ? "See Less" : "See More"}
                <ToggleIcon className="h-4 w-4" aria-hidden />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
