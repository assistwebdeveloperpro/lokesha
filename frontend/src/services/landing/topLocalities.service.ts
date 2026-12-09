import { apiFetch } from "../apiClient";

export type TopLocality = {
  locality: string;
  propertyCount: number;
};

export type TopLocalitiesListingType = "sale" | "rent-lease";

export type TopLocalitiesScope = {
  category: "residential" | "commercial" | "pg-co-living" | "plot-land" | "all";
  listingType: TopLocalitiesListingType;
  subType?: string;
  // PG only narrowing
  gender?: "male" | "female";
  foods?: string[];
};

// Plots alone (without lands) are only countable, they have no landing category
export type TopLocalitiesCountScope = Omit<TopLocalitiesScope, "category"> & {
  category: TopLocalitiesScope["category"] | "plot";
};

export type TopLocalitiesQuery = Partial<TopLocalitiesCountScope> & {
  city?: string;
  limit?: number;
};

export async function fetchTopLocalities(query: TopLocalitiesQuery = {}, signal?: AbortSignal) {
  const params = new URLSearchParams();
  if (query.city) params.set("city", query.city);
  if (query.category) params.set("category", query.category);
  if (query.listingType) params.set("listingType", query.listingType);
  if (query.subType) params.set("subType", query.subType);
  if (query.gender) params.set("gender", query.gender);
  if (query.foods?.length) params.set("foods", query.foods.join(","));
  if (query.limit) params.set("limit", String(query.limit));
  const queryString = params.toString();

  const response = await apiFetch<{ items: TopLocality[] }>(
    `/top-localities${queryString ? `?${queryString}` : ""}`,
    { method: "GET", signal },
  );

  return response.items;
}
