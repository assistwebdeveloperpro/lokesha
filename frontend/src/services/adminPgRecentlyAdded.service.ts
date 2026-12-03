import type {
  AddLimelightResult,
  LimelightEntriesResponse,
  LimelightSearchQuery,
  LimelightSearchResponse,
  ProjectSelectionApi,
} from "./adminLimelightProjects.service";
import { apiFetch, getAssetUrl } from "./apiClient";

const BASE_PATH = "/master/pg-recently-added";

type PgSummary = {
  propertyId: string;
  pgName: string;
  listingNumber: number;
  listerName: string | null;
  publishedAt: string | null;
  locality: string | null;
  city: string | null;
  priceMin: number | null;
  priceMax: number | null;
  mainImage: string | null;
};

type PgSearchResponse = Omit<LimelightSearchResponse, "items"> & {
  items: (PgSummary & { alreadyAdded: boolean })[];
};

type PgEntriesResponse = Omit<LimelightEntriesResponse, "items"> & {
  items: (PgSummary & { position: number; isVisible: boolean })[];
};

const authHeaders = (token: string) => ({ Authorization: `Bearer ${token}` });

// The selection screens are shaped around projects, so a PG is presented as one
const toSummary = (pg: PgSummary) => ({
  projectId: pg.propertyId,
  projectName: pg.pgName,
  builderName: pg.listerName ? `By ${pg.listerName}` : null,
  publishedAt: pg.publishedAt,
  locality: pg.locality,
  city: pg.city,
  priceMin: pg.priceMin,
  priceMax: pg.priceMax,
  mainImage: pg.mainImage ? getAssetUrl(pg.mainImage) : null,
});

export const pgRecentlyAddedApi: ProjectSelectionApi = {
  async search(query: LimelightSearchQuery, token: string) {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== "") params.set(key, String(value));
    });

    const response = await apiFetch<PgSearchResponse>(`${BASE_PATH}/search?${params}`, {
      method: "GET",
      headers: authHeaders(token),
    });

    return {
      ...response,
      items: response.items.map((pg) => ({
        ...toSummary(pg),
        listingNumber: pg.listingNumber,
        detailsSource: null,
        alreadyAdded: pg.alreadyAdded,
      })),
    };
  },

  async fetchEntries(token: string) {
    const response = await apiFetch<PgEntriesResponse>(BASE_PATH, {
      method: "GET",
      headers: authHeaders(token),
    });

    return {
      ...response,
      items: response.items.map((pg) => ({ ...toSummary(pg), position: pg.position, isVisible: pg.isVisible })),
    };
  },

  addProjects(propertyIds: string[], token: string) {
    return apiFetch<AddLimelightResult>(BASE_PATH, {
      method: "POST",
      headers: authHeaders(token),
      body: { propertyIds },
    });
  },

  removeProject(propertyId: string, token: string) {
    return apiFetch<null>(`${BASE_PATH}/${propertyId}`, {
      method: "DELETE",
      headers: authHeaders(token),
    });
  },

  saveOrder(propertyIds: string[], token: string) {
    return apiFetch<null>(`${BASE_PATH}/order`, {
      method: "PUT",
      headers: authHeaders(token),
      body: { propertyIds },
    });
  },
};
