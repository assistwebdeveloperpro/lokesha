"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { SitemapLinkGroup } from "@/lib/sitemap/sitemapSections";
import { SitemapLinkList } from "./SitemapLinkList";
import { SitemapSectionHeading } from "./SitemapSectionHeading";

type SitemapSectionExplorerProps = {
  title: string;
  groups: SitemapLinkGroup[];
  searchable: boolean;
};

const normalize = (value: string) => value.trim().toLowerCase();

export function SitemapSectionExplorer({
  title,
  groups,
  searchable,
}: SitemapSectionExplorerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [query, setQuery] = useState("");

  const filters = groups.map((group, index) => ({
    index,
    label: group.filterLabel ?? group.title ?? "All",
  }));
  const showFilters = searchable && groups.length > 1;
  const activeGroup = groups[showFilters ? activeIndex : 0];

  const links = useMemo(() => {
    const term = normalize(query);
    if (!term || !searchable) return activeGroup.links;
    return activeGroup.links.filter((link) =>
      normalize(link.label).includes(term),
    );
  }, [activeGroup, query, searchable]);

  return (
    <>
      {searchable && (
        <div className="grid gap-5 rounded-3xl border border-sky-100 bg-linear-to-br from-white via-sky-50/60 to-white p-5 shadow-lg shadow-sky-900/5 sm:p-6">
          <div>
            <label
              htmlFor="sitemap-locality-search"
              className="mb-3 flex items-center gap-2 text-sm font-semibold tracking-wide text-slate-600 [word-spacing:0.2em]"
            >
              <span className="h-4 w-1 rounded-full bg-sky-500" aria-hidden />
              Search locality
            </label>
            <div className="relative w-full lg:max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden
              />
              <input
                id="sitemap-locality-search"
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by locality name"
                autoComplete="off"
                className="w-full rounded-2xl border border-slate-200 bg-white py-3 pr-11 pl-11 text-sm text-slate-800 shadow-sm placeholder:text-slate-400 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 flex cursor-pointer h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>
              )}
            </div>
          </div>

          {showFilters && (
            <div>
              <p className="mb-3 flex items-center gap-2 text-sm font-semibold tracking-wide text-slate-600 [word-spacing:0.2em]">
                <span className="h-4 w-1 rounded-full bg-sky-500" aria-hidden />
                Filter
              </p>
              <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter">
                {filters.map((filter) => {
                  const active = filter.index === activeIndex;
                  return (
                    <button
                      key={filter.index}
                      type="button"
                      onClick={() => setActiveIndex(filter.index)}
                      aria-pressed={active}
                      className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition ${
                        active
                          ? "bg-navy-blue text-white shadow-md shadow-slate-900/20"
                          : "bg-white text-slate-700 shadow-sm ring-1 ring-slate-200 hover:text-sky-700 hover:ring-sky-300"
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      <section aria-labelledby="section-group-heading">
        <SitemapSectionHeading
          id="section-group-heading"
          title={activeGroup.title ?? title}
        />
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {links.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">
              No localities found for &ldquo;{query.trim()}&rdquo;.
            </p>
          ) : (
            <SitemapLinkList links={links} spacious />
          )}
        </div>
      </section>
    </>
  );
}
