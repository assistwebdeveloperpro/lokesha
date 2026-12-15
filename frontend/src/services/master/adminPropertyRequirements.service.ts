import { apiFetch } from "../apiClient";

export type AdminPropertyRequirement = {
  id: string;
  user: { name: string; email: string; mobile: string };
  requirement: string;
  listingType: string;
  propertyType: string;
  subTypes: string[];
  localities: string[];
  city: string;
  budgetMin: number | null;
  budgetMax: number | null;
  constructionStatus: string | null;
  areaMin: number | null;
  areaMax: number | null;
  bedrooms: number | null;
  submittedAs: string | null;
  whatsappUpdates: boolean;
  createdAt: string;
};

export type AdminPropertyRequirementsQuery = {
  page: number;
  limit: number;
  search?: string;
  listingType?: string;
  propertyType?: string;
  subType?: string;
  constructionStatus?: string;
  city?: string;
  locality?: string;
  dateFrom?: string;
  dateTo?: string;
};

export type AdminPropertyRequirementsResponse = {
  items: AdminPropertyRequirement[];
  page: number;
  limit: number;
  total: number;
};

export function fetchAdminPropertyRequirements(query: AdminPropertyRequirementsQuery, token: string) {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== "") params.set(key, String(value));
  });

  return apiFetch<AdminPropertyRequirementsResponse>(`/master/property-requirements?${params.toString()}`, {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });
}
