import { buildShortPath } from "@/lib/property-share/propertyShare";
import {
  fetchSitemapCities,
  fetchSitemapListings,
  fetchSitemapLocalities,
} from "@/services/landing/sitemap.service";
import {
  buildSitemapIndexXml,
  buildUrlSetXml,
  type SitemapUrlEntry,
} from "./buildSitemapXml";
import { SITEMAP_PAGES } from "./sitemapPages";
import {
  aggregateCities,
  buildCitySitemapPath,
  buildLocalityHref,
  buildSegmentHref,
  groupLocalitiesBySegment,
} from "./sitemapData";
import { SITEMAP_SEGMENTS } from "./sitemapSegments";

export const SITEMAP_FILES_BASE = "/sitemaps";
export const SITEMAP_INDEX_PATH = "/sitemap.xml";

const PAGES_FILE = "pages.xml";
const LOCATIONS_FILE = "locations.xml";
const LISTINGS_FILE_PATTERN = /^listings-(\d+)\.xml$/;

const filePath = (fileName: string) => `${SITEMAP_FILES_BASE}/${fileName}`;

async function buildPagesXml() {
  const cities = aggregateCities(await fetchSitemapCities());

  const entries: SitemapUrlEntry[] = [
    ...SITEMAP_PAGES.map((page) => ({
      path: page.href,
      changeFrequency: "monthly" as const,
      priority: page.href === "/" ? 1 : 0.5,
    })),
    ...cities.map((city) => ({
      path: buildCitySitemapPath(city.slug),
      changeFrequency: "daily" as const,
      priority: 0.4,
    })),
  ];

  return buildUrlSetXml(entries);
}

// City hubs per category, then one search page per locality
async function buildLocationsXml() {
  const [cityRows, localityRows] = await Promise.all([
    fetchSitemapCities(),
    fetchSitemapLocalities(),
  ]);
  const cities = aggregateCities(cityRows);
  const entries = new Map<string, SitemapUrlEntry>();

  for (const city of cities) {
    for (const segment of SITEMAP_SEGMENTS) {
      if (!city.counts[segment.key]) continue;

      const path = buildSegmentHref(segment, city.name);
      entries.set(path, { path, changeFrequency: "daily", priority: 0.8 });
    }

    const localities = groupLocalitiesBySegment(localityRows, city.name);
    for (const segment of SITEMAP_SEGMENTS) {
      for (const locality of localities[segment.key]) {
        const path = buildLocalityHref(segment, city.name, locality.name);
        entries.set(path, { path, changeFrequency: "daily", priority: 0.6 });
      }
    }
  }

  return buildUrlSetXml([...entries.values()]);
}

async function buildListingsXml(page: number) {
  const { items } = await fetchSitemapListings(page);

  return buildUrlSetXml(
    items.map((item) => ({
      path: buildShortPath(item.shortCode),
      lastModified: item.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  );
}

export async function buildSitemapIndex() {
  const { totalPages } = await fetchSitemapListings(1);
  const listingFiles = Array.from(
    { length: totalPages },
    (_, index) => `listings-${index + 1}.xml`,
  );

  return buildSitemapIndexXml(
    [PAGES_FILE, LOCATIONS_FILE, ...listingFiles].map((fileName) => ({
      path: filePath(fileName),
    })),
  );
}

// Returns null for a file name that is not part of the sitemap
export async function buildSitemapFile(fileName: string) {
  if (fileName === PAGES_FILE) return buildPagesXml();
  if (fileName === LOCATIONS_FILE) return buildLocationsXml();

  const page = Number(LISTINGS_FILE_PATTERN.exec(fileName)?.[1]);
  return page >= 1 ? buildListingsXml(page) : null;
}
