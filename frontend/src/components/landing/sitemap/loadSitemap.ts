import { cache } from "react";
import {
  aggregateCities,
  findCityBySlug,
  groupLocalitiesBySegment,
} from "@/lib/sitemap/sitemapData";
import {
  buildDeveloperLinks,
  buildProjectLinks,
  buildPropertyLinks,
} from "@/lib/sitemap/sitemapLinks";
import { buildResidentialBlocks } from "@/lib/sitemap/sitemapResidential";
import {
  fetchSitemapResidential,
  fetchSitemapCities,
  fetchSitemapLocalities,
  fetchSitemapProjects,
  fetchSitemapProperties,
} from "@/services/landing/sitemap.service";

// A failed block shows as empty instead of taking the whole page down
const orEmpty = async <T>(request: Promise<T[]>): Promise<T[]> => {
  try {
    return await request;
  } catch {
    return [];
  }
};

// An unreachable backend shows an empty directory instead of an error page
export const loadSitemapCities = cache(async () => {
  try {
    return aggregateCities(await fetchSitemapCities());
  } catch {
    return [];
  }
});

// Null when the city has no listings, so the page can answer with a 404
export const loadCitySitemap = cache(async (citySlug: string) => {
  const city = findCityBySlug(await loadSitemapCities(), citySlug);
  if (!city) return null;

  const [localityRows, residentialRows, projectRows] = await Promise.all([
    orEmpty(fetchSitemapLocalities(city.name)),
    orEmpty(fetchSitemapResidential(city.name)),
    orEmpty(fetchSitemapProjects(city.name)),
  ]);

  return {
    city,
    localitiesBySegment: groupLocalitiesBySegment(localityRows, city.name),
    residentialBlocks: buildResidentialBlocks(residentialRows, city.name),
    projects: buildProjectLinks(projectRows, city.name),
    developers: buildDeveloperLinks(projectRows, city.name),
  };
});

export type CitySitemapData = NonNullable<
  Awaited<ReturnType<typeof loadCitySitemap>>
>;

export const loadCityProperties = cache(
  async (cityName: string, page: number) => {
    try {
      const { items, total, totalPages } = await fetchSitemapProperties(
        cityName,
        page,
      );
      return { links: buildPropertyLinks(items), total, totalPages };
    } catch {
      return { links: [], total: 0, totalPages: 1 };
    }
  },
);
