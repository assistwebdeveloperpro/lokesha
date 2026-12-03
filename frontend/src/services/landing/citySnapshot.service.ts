import { apiFetch } from "../apiClient";

export type CitySnapshotCategory = "residential" | "commercial";

export type CitySnapshot = {
  totalProperties: number;
  underBudget: number;
  readyToMove: number;
  underConstruction: number;
};

export async function fetchCitySnapshot(
  category: CitySnapshotCategory,
  city?: string,
  signal?: AbortSignal,
) {
  const params = new URLSearchParams({ category });
  if (city) params.set("city", city);

  return apiFetch<CitySnapshot>(`/city-snapshot?${params}`, { method: "GET", signal });
}
