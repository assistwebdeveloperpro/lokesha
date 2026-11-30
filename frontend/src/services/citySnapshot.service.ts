import { apiFetch } from "./apiClient";

export type CitySnapshot = {
  totalProperties: number;
  underFiftyLakhs: number;
  readyToMove: number;
  underConstruction: number;
};

export async function fetchCitySnapshot(city?: string, signal?: AbortSignal) {
  const queryString = city ? `?${new URLSearchParams({ city })}` : "";

  return apiFetch<CitySnapshot>(`/city-snapshot${queryString}`, { method: "GET", signal });
}
