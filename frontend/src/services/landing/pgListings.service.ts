import type {
  PublicSearchListing,
  PublicSearchListResponse,
} from "@/components/landing/property-search/property-list/publicSearchListing.types";
import { apiFetch, getAssetUrl } from "../apiClient";

const ALL_PAGE_SIZE = 50;

export type PgListingsFilters = { city?: string; listingType?: "sale" | "rent-lease" };

async function fetchPgListingsPage<T extends PublicSearchListing>(
  endpoint: string,
  query: { page: number } & PgListingsFilters,
  signal?: AbortSignal,
) {
  const params = new URLSearchParams({ page: String(query.page), pageSize: String(ALL_PAGE_SIZE) });
  if (query.city) params.set("city", query.city);
  if (query.listingType) params.set("listingType", query.listingType);

  const response = await apiFetch<Omit<PublicSearchListResponse, "items"> & { items: T[] }>(`${endpoint}?${params}`, {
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
export async function fetchAllPgListings<T extends PublicSearchListing = PublicSearchListing>(
  endpoint: string,
  filters: PgListingsFilters = {},
  signal?: AbortSignal,
): Promise<T[]> {
  const first = await fetchPgListingsPage<T>(endpoint, { page: 1, ...filters }, signal);
  const pageCount = Math.ceil(first.total / first.pageSize);
  const rest = await Promise.all(
    Array.from({ length: Math.max(pageCount - 1, 0) }, (_, index) =>
      fetchPgListingsPage<T>(endpoint, { page: index + 2, ...filters }, signal),
    ),
  );

  return [first, ...rest].flatMap(({ items }) => items);
}
