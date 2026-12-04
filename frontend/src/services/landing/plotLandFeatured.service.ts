import { fetchAllPgListings, type PgListingsFilters } from "./pgListings.service";

const PLOT_LAND_FEATURED_ENDPOINT = "/plot-land-featured";

export const fetchAllPlotLandFeatured = (filters?: PgListingsFilters, signal?: AbortSignal) =>
  fetchAllPgListings(PLOT_LAND_FEATURED_ENDPOINT, filters, signal);
