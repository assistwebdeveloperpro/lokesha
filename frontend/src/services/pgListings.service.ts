import type {
  PublicSearchListing,
  PublicSearchListResponse,
} from "@/components/landing/property-search/property-list/publicSearchListing.types";
import { apiFetch, getAssetUrl } from "./apiClient";

const ALL_PAGE_SIZE = 50;

export type PgListingsFilters = { city?: string };

async function fetchPgListingsPage(
  endpoint: string,
  query: { page: number } & PgListingsFilters,
  signal?: AbortSignal,
) {
  const params = new URLSearchParams({ page: String(query.page), pageSize: String(ALL_PAGE_SIZE) });
  if (query.city) params.set("city", query.city);

  const response = await apiFetch<PublicSearchListResponse>(`${endpoint}?${params}`, {
    method: "GET",
    signal,
  });

  return {
    ...response,
    items: response.items.map((listing) => ({
      ...listing,
      imageUrl: listing.imageUrl ? getAssetUrl(listing.imageUrl) : null,
    })),
  };
}

// Walks every page so the slider shows all the PGs the admin selected
export async function fetchAllPgListings(
  endpoint: string,
  filters: PgListingsFilters = {},
  signal?: AbortSignal,
): Promise<PublicSearchListing[]> {
  const first = await fetchPgListingsPage(endpoint, { page: 1, ...filters }, signal);
  const pageCount = Math.ceil(first.total / first.pageSize);
  const rest = await Promise.all(
    Array.from({ length: Math.max(pageCount - 1, 0) }, (_, index) =>
      fetchPgListingsPage(endpoint, { page: index + 2, ...filters }, signal),
    ),
  );

  return [first, ...rest].flatMap(({ items }) => items);
}
