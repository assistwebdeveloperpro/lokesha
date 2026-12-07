import { apiFetch } from "../apiClient";

export type AdminBrochureDownload = {
  id: string;
  user: { name: string; mobile: string | null; email: string | null };
  property: {
    id: string;
    title: string;
    listingNumber: number;
    listedBy: string | null;
    propertyType: string;
    listingType: string;
    locality: string;
    city: string | null;
    price: number | null;
    areaSqft: number | null;
  };
  downloadedAt: string;
};

export type AdminBrochureDownloadsQuery = {
  page: number;
  limit: number;
};

export type AdminBrochureDownloadsResponse = {
  items: AdminBrochureDownload[];
  page: number;
  limit: number;
  total: number;
};

export function fetchAdminBrochureDownloads(query: AdminBrochureDownloadsQuery, token: string) {
  const params = new URLSearchParams({ page: String(query.page), limit: String(query.limit) });

  return apiFetch<AdminBrochureDownloadsResponse>(`/master/brochure-downloads?${params.toString()}`, {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });
}
