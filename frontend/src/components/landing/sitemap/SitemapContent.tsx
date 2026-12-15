import Link from "next/link";
import { Key, LayoutGrid, MapPin, ShoppingBag, type LucideIcon } from "lucide-react";
import {
  SITEMAP_PATH,
  type SitemapCity,
} from "@/lib/sitemap/sitemapData";
import type { SitemapDeal } from "@/lib/sitemap/sitemapGroups";
import type { SitemapLink } from "@/lib/sitemap/sitemapLinks";
import type { CitySitemapData } from "./loadSitemap";
import { SitemapCityBlocks } from "./SitemapCityBlocks";
import { SitemapHero } from "./SitemapHero";
import { SitemapPagesSection } from "./SitemapPagesSection";

type SitemapContentProps = {
  cities: SitemapCity[];
  activeCity?: SitemapCity;
  deal?: SitemapDeal;
  data: CitySitemapData | null;
  propertyLinks: SitemapLink[];
  propertyTotal: number;
};

const DEAL_OPTIONS: {
  key: SitemapDeal | undefined;
  label: string;
  icon: LucideIcon;
}[] = [
  { key: undefined, label: "All", icon: LayoutGrid },
  { key: "buy", label: "Buy", icon: ShoppingBag },
  { key: "rent", label: "Rent", icon: Key },
];

const buildHref = (citySlug?: string, deal?: SitemapDeal) => {
  const params = new URLSearchParams();
  if (citySlug) params.set("city", citySlug);
  if (deal) params.set("deal", deal);
  const query = params.toString();
  return query ? `${SITEMAP_PATH}?${query}` : SITEMAP_PATH;
};

export function SitemapContent({
  cities,
  activeCity,
  deal,
  data,
  propertyLinks,
  propertyTotal,
}: SitemapContentProps) {
  return (
    <>
      <SitemapHero
        title="Sitemap"
        description="Find every section of Lokesha in one place. Browse property for sale, rent and lease by city, BHK, locality, project and developer."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Sitemap" }]}
      />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {cities.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            Cities will appear here as soon as properties are listed.
          </p>
        ) : (
          <>
            <div className="grid gap-6 rounded-3xl border border-sky-100 bg-linear-to-br from-white via-sky-50/60 to-white p-5 shadow-lg shadow-sky-900/5 sm:p-6 lg:grid-cols-[auto_1fr] lg:items-start lg:gap-10">
              <nav aria-label="Deal type">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold tracking-widest text-slate-500 uppercase">
                  <span className="h-4 w-1 rounded-full bg-sky-500" aria-hidden />
                  Looking to
                </p>
                <div className="inline-flex w-full rounded-2xl bg-slate-100 p-1 ring-1 ring-slate-200/70 sm:w-auto">
                  {DEAL_OPTIONS.map(({ key, label, icon: Icon }) => {
                    const active = key === deal;
                    return (
                      <Link
                        key={label}
                        href={buildHref(activeCity?.slug, key)}
                        scroll={false}
                        aria-current={active ? "true" : undefined}
                        className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-2 text-sm font-semibold transition sm:flex-none ${
                          active
                            ? "bg-linear-to-br from-sky-500 to-sky-400 text-white shadow-md shadow-sky-500/30"
                            : "text-slate-600 hover:text-sky-700"
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden />
                        {label}
                      </Link>
                    );
                  })}
                </div>
              </nav>

              <nav aria-label="Cities" className="min-w-0">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold tracking-widest text-slate-500 uppercase">
                  <span className="h-4 w-1 rounded-full bg-sky-500" aria-hidden />
                  City
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {cities.map((city) => {
                    const active = city.slug === activeCity?.slug;
                    return (
                      <Link
                        key={city.slug}
                        href={buildHref(city.slug, deal)}
                        scroll={false}
                        aria-current={active ? "true" : undefined}
                        className={`inline-flex items-center gap-2 rounded-full py-1.5 pr-3 pl-2 text-sm font-medium transition ${
                          active
                            ? "bg-navy-blue text-white shadow-md shadow-slate-900/20"
                            : "bg-white text-slate-700 shadow-sm ring-1 ring-slate-200 hover:text-sky-700 hover:ring-sky-300"
                        }`}
                      >
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-full ${
                            active ? "bg-sky-500 text-white" : "bg-sky-50 text-sky-600"
                          }`}
                        >
                          <MapPin className="h-3.5 w-3.5" aria-hidden />
                        </span>
                        {city.name}
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs ${
                            active ? "bg-white/15 text-white" : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {city.total.toLocaleString("en-IN")}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </nav>
            </div>
            {data && (
              <SitemapCityBlocks
                data={data}
                deal={deal}
                propertyLinks={propertyLinks}
                propertyTotal={propertyTotal}
              />
            )}
          </>
        )}
        <SitemapPagesSection />
      </div>
    </>
  );
}
