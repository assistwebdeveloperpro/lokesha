import { apiFetch } from "./apiClient";

export type TopLocality = {
  locality: string;
  propertyCount: number;
};

export type TopLocalitiesQuery = {
  city?: string;
  limit?: number;
};

export async function fetchTopLocalities(query: TopLocalitiesQuery = {}, signal?: AbortSignal) {
  const params = new URLSearchParams();
  if (query.city) params.set("city", query.city);
  if (query.limit) params.set("limit", String(query.limit));
  const queryString = params.toString();

  const response = await apiFetch<{ items: TopLocality[] }>(
    `/top-localities${queryString ? `?${queryString}` : ""}`,
    { method: "GET", signal },
  );

  return response.items;
}
