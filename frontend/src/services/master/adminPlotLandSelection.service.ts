import type {
  AddLimelightResult,
  LimelightEntriesResponse,
  LimelightSearchQuery,
  LimelightSearchResponse,
  ProjectSelectionApi,
} from "./adminLimelightProjects.service";
import type { PropertyDetailsSource } from "@/lib/property-search-url/propertyDetailsUrl";
import { apiFetch, getAssetUrl } from "../apiClient";

type PlotLandSummary = {
  propertyId: string;
  title: string;
  listingNumber: number;
  listerName: string | null;
  locality: string | null;
  city: string | null;
  priceMin: number | null;
  priceMax: number | null;
  mainImage: string | null;
};

type PlotLandSearchResponse = Omit<LimelightSearchResponse, "items"> & {
  items: (PlotLandSummary & { detailsSource: PropertyDetailsSource | null; alreadyAdded: boolean })[];
};

type PlotLandEntriesResponse = Omit<LimelightEntriesResponse, "items"> & {
  items: (PlotLandSummary & { position: number; isVisible: boolean })[];
};

const authHeaders = (token: string) => ({ Authorization: `Bearer ${token}` });

// The selection screens are shaped around projects, so a plot or land is presented as one
const toSummary = (property: PlotLandSummary) => ({
  projectId: property.propertyId,
  projectName: property.title,
  builderName: property.listerName ? `By ${property.listerName}` : null,
  locality: property.locality,
  city: property.city,
  priceMin: property.priceMin,
  priceMax: property.priceMax,
  mainImage: property.mainImage ? getAssetUrl(property.mainImage) : null,
});

// One client per plot and land selection section, they all share the same admin endpoints
const createPlotLandSelectionApi = (basePath: string): ProjectSelectionApi => ({
  async search(query: LimelightSearchQuery, token: string) {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== "") params.set(key, String(value));
    });

    const response = await apiFetch<PlotLandSearchResponse>(`${basePath}/search?${params}`, {
      method: "GET",
      headers: authHeaders(token),
    });

    return {
      ...response,
      items: response.items.map((property) => ({
        ...toSummary(property),
        listingNumber: property.listingNumber,
        detailsSource: property.detailsSource,
        alreadyAdded: property.alreadyAdded,
      })),
    };
  },

  async fetchEntries(token: string) {
    const response = await apiFetch<PlotLandEntriesResponse>(basePath, {
      method: "GET",
      headers: authHeaders(token),
    });

    return {
      ...response,
      items: response.items.map((property) => ({
        ...toSummary(property),
        position: property.position,
        isVisible: property.isVisible,
      })),
    };
  },

  addProjects(propertyIds: string[], token: string) {
    return apiFetch<AddLimelightResult>(basePath, {
      method: "POST",
      headers: authHeaders(token),
      body: { propertyIds },
    });
  },

  removeProject(propertyId: string, token: string) {
    return apiFetch<null>(`${basePath}/${propertyId}`, {
      method: "DELETE",
      headers: authHeaders(token),
    });
  },

  saveOrder(propertyIds: string[], token: string) {
    return apiFetch<null>(`${basePath}/order`, {
      method: "PUT",
      headers: authHeaders(token),
      body: { propertyIds },
    });
  },
});

export const plotLandRecentlyAddedApi = createPlotLandSelectionApi("/master/plot-land-recently-added");
export const plotLandFeaturedApi = createPlotLandSelectionApi("/master/plot-land-featured");
