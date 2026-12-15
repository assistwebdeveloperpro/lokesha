import { apiFetch } from "../apiClient";

export type SitemapCountRow = {
  city: string;
  propertyType: string;
  listingType: string;
  propertyCount: number;
};

export type SitemapLocalityRow = SitemapCountRow & { locality: string };

export type SitemapResidentialRow = {
  locality: string;
  listingType: string;
  subType: string;
  constructionStatus: string | null;
  bedrooms: number | null;
  propertyCount: number;
};

export type SitemapProjectRow = {
  project: string;
  developer: string | null;
  locality: string | null;
  propertyType: string;
  listingType: string;
  propertyCount: number;
};

export type SitemapPropertyRow = {
  shortCode: string;
  propertyType: string;
  listingType: string;
  subType: string;
  bedrooms: number | null;
  locality: string;
  city: string;
};

export type SitemapPropertiesPage = {
  total: number;
  totalPages: number;
  items: SitemapPropertyRow[];
};

export const SITEMAP_PROPERTIES_PAGE_SIZE = 200;

export type SitemapListingRow = {
  shortCode: string;
  updatedAt: string;
};

export type SitemapListingsPage = {
  total: number;
  totalPages: number;
  items: SitemapListingRow[];
};

export const SITEMAP_LISTINGS_PAGE_SIZE = 5000;

// Sitemaps are read by crawlers, so a short server cache keeps the database calm
const CACHE_OPTIONS = { method: "GET", next: { revalidate: 900 } } as const;

export async function fetchSitemapCities() {
  const response = await apiFetch<{ items: SitemapCountRow[] }>(
    "/sitemap/cities",
    CACHE_OPTIONS,
  );
  return response.items;
}

export async function fetchSitemapLocalities(city?: string) {
  const params = new URLSearchParams();
  if (city) params.set("city", city);
  const query = params.toString();

  const response = await apiFetch<{ items: SitemapLocalityRow[] }>(
    `/sitemap/localities${query ? `?${query}` : ""}`,
    CACHE_OPTIONS,
  );
  return response.items;
}

const cityQuery = (city: string) => new URLSearchParams({ city }).toString();

export async function fetchSitemapResidential(city: string) {
  const response = await apiFetch<{ items: SitemapResidentialRow[] }>(
    `/sitemap/residential?${cityQuery(city)}`,
    CACHE_OPTIONS,
  );
  return response.items;
}

export async function fetchSitemapProjects(city: string) {
  const response = await apiFetch<{ items: SitemapProjectRow[] }>(
    `/sitemap/projects?${cityQuery(city)}`,
    CACHE_OPTIONS,
  );
  return response.items;
}

export function fetchSitemapProperties(city: string, page: number) {
  const params = new URLSearchParams({
    city,
    page: String(page),
    pageSize: String(SITEMAP_PROPERTIES_PAGE_SIZE),
  });

  return apiFetch<SitemapPropertiesPage>(
    `/sitemap/properties?${params}`,
    CACHE_OPTIONS,
  );
}

export function fetchSitemapListings(page: number) {
  const params = new URLSearchParams({
    page: String(page),
    pageSize: String(SITEMAP_LISTINGS_PAGE_SIZE),
  });

  return apiFetch<SitemapListingsPage>(
    `/sitemap/listings?${params}`,
    CACHE_OPTIONS,
  );
}
