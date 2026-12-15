import { buildLandingUrl } from "@/lib/property-search-url/buildLandingUrl";
import { buildSearchUrl } from "@/lib/property-search-url/buildSearchUrl";
import { findKnownCity } from "@/lib/property-search-url/cityTemplate";
import { LANDING_KNOWN_CITIES } from "@/lib/property-search-url/landingKnownCities";
import { EMPTY_MORE_FILTERS } from "@/lib/property-search-url/moreFilters.types";
import { toUrlSegment } from "@/lib/property-search-url/slug";
import type {
  SitemapCountRow,
  SitemapLocalityRow,
} from "@/services/landing/sitemap.service";
import {
  SITEMAP_SEGMENTS,
  findSegment,
  getSegmentCategorySlug,
  type SitemapSegment,
} from "./sitemapSegments";

export const SITEMAP_PATH = "/sitemap";

export type SitemapCity = {
  name: string;
  slug: string;
  total: number;
  counts: Record<string, number>;
};

export type SitemapLocality = {
  name: string;
  href: string;
  count: number;
};

const knownCityName = (city: string) =>
  findKnownCity(toUrlSegment(city), LANDING_KNOWN_CITIES);

// "SOUTH BOPAL" and "south bopal" read the same, so show one tidy form
export const toDisplayName = (text: string) =>
  text
    .toLowerCase()
    .replace(/(^|[\s(-])\p{L}/gu, (match) => match.toUpperCase());

export const buildCitySitemapPath = (citySlug: string) =>
  `${SITEMAP_PATH}/${citySlug}`;

export const buildSectionSitemapPath = (citySlug: string, sectionKey: string) =>
  `${SITEMAP_PATH}/${citySlug}/${sectionKey}`;

export const buildSegmentHref = (segment: SitemapSegment, cityName: string) =>
  buildLandingUrl({
    category: segment.category,
    cityName,
    transaction: segment.landingTransaction,
  });

export type SitemapSearchFilters = {
  locality?: string;
  bedrooms?: number;
  project?: string;
  builder?: string;
  propertyType?: string;
  constructionStatus?: string;
};

export const buildSearchHref = (
  segment: SitemapSegment,
  cityName: string,
  {
    locality,
    bedrooms,
    project,
    builder,
    propertyType,
    constructionStatus,
  }: SitemapSearchFilters = {},
) =>
  buildSearchUrl({
    transaction: segment.searchTransaction,
    category: getSegmentCategorySlug(segment),
    cityName,
    localities: locality ? [locality] : [],
    projects: project ? [project] : [],
    builders: builder ? [builder] : [],
    bedrooms: bedrooms ? [bedrooms] : [],
    propertyTypes: propertyType ? [propertyType] : [],
    constructionStatuses: constructionStatus ? [constructionStatus] : [],
    saleTypes: [],
    occupancies: [],
    genders: [],
    postedBy: [],
    more: EMPTY_MORE_FILTERS,
    page: 1,
  });

export const buildLocalityHref = (
  segment: SitemapSegment,
  cityName: string,
  locality: string,
) => buildSearchHref(segment, cityName, { locality });

// Cities the site can actually route to, A to Z
export function aggregateCities(rows: SitemapCountRow[]): SitemapCity[] {
  const cities = new Map<string, SitemapCity>();

  for (const row of rows) {
    const name = knownCityName(row.city);
    const segment = findSegment(row.propertyType, row.listingType);
    if (!name || !segment) continue;

    const city = cities.get(name) ?? {
      name,
      slug: toUrlSegment(name),
      total: 0,
      counts: {},
    };
    city.counts[segment.key] =
      (city.counts[segment.key] ?? 0) + row.propertyCount;
    city.total += row.propertyCount;
    cities.set(name, city);
  }

  return [...cities.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export const findCityBySlug = (cities: SitemapCity[], slug: string) =>
  cities.find((city) => city.slug === slug.toLowerCase());

// Localities of one city per segment key, A to Z
export function groupLocalitiesBySegment(
  rows: SitemapLocalityRow[],
  cityName: string,
): Record<string, SitemapLocality[]> {
  const grouped = new Map<string, Map<string, SitemapLocality>>();

  for (const row of rows) {
    const segment = findSegment(row.propertyType, row.listingType);
    if (!segment || knownCityName(row.city) !== cityName) continue;

    const name = toDisplayName(row.locality);
    const bucket = grouped.get(segment.key) ?? new Map<string, SitemapLocality>();
    const existing = bucket.get(name);

    bucket.set(name, {
      name,
      href: existing?.href ?? buildLocalityHref(segment, cityName, name),
      count: (existing?.count ?? 0) + row.propertyCount,
    });
    grouped.set(segment.key, bucket);
  }

  return Object.fromEntries(
    SITEMAP_SEGMENTS.map((segment) => [
      segment.key,
      [...(grouped.get(segment.key)?.values() ?? [])].sort((a, b) =>
        a.name.localeCompare(b.name),
      ),
    ]),
  );
}
