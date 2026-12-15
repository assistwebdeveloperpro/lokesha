import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  SITEMAP_PATH,
  buildCitySitemapPath,
  type SitemapCity,
} from "@/lib/sitemap/sitemapData";
import type { SitemapLinkGroup } from "@/lib/sitemap/sitemapSections";
import { SitemapHero } from "./SitemapHero";
import { SitemapSectionExplorer } from "./SitemapSectionExplorer";

type SitemapSectionContentProps = {
  city: SitemapCity;
  title: string;
  groups: SitemapLinkGroup[];
  searchable?: boolean;
  pagination?: {
    page: number;
    totalPages: number;
    hrefFor: (page: number) => string;
  };
};

const pageLinkClass =
  "inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-300 hover:text-sky-700";

export function SitemapSectionContent({
  city,
  title,
  groups,
  searchable = false,
  pagination,
}: SitemapSectionContentProps) {
  const visibleGroups = groups.filter((group) => group.links.length > 0);

  return (
    <>
      <SitemapHero
        title={title}
        description={`Every link in this section of the ${city.name} sitemap.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Sitemap", href: SITEMAP_PATH },
          { label: city.name, href: buildCitySitemapPath(city.slug) },
          { label: title },
        ]}
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {visibleGroups.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            Links will appear here as soon as properties are listed.
          </p>
        ) : (
          <SitemapSectionExplorer
            title={title}
            groups={visibleGroups}
            searchable={searchable}
          />
        )}

        {pagination && pagination.totalPages > 1 && (
          <nav
            aria-label="Pages"
            className="flex items-center justify-center gap-3"
          >
            {pagination.page > 1 && (
              <Link
                href={pagination.hrefFor(pagination.page - 1)}
                rel="prev"
                className={pageLinkClass}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
                Previous
              </Link>
            )}
            <span className="rounded-full bg-sky-50 px-3 py-1.5 text-sm font-medium text-sky-700 ring-1 ring-sky-100">
              Page {pagination.page} of {pagination.totalPages}
            </span>
            {pagination.page < pagination.totalPages && (
              <Link
                href={pagination.hrefFor(pagination.page + 1)}
                rel="next"
                className={pageLinkClass}
              >
                Next
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            )}
          </nav>
        )}
      </div>
    </>
  );
}
