import { apiFetch } from "../apiClient";

export type AdminContactEnquiry = {
  id: string;
  fullName: string;
  mobileNumber: string;
  email: string | null;
  city: string | null;
  message: string;
  createdAt: string;
};

export type AdminContactEnquiriesQuery = {
  page: number;
  limit: number;
  search?: string;
  city?: string;
  dateFrom?: string;
  dateTo?: string;
  enquiryId?: string;
};

export type AdminContactEnquiriesResponse = {
  items: AdminContactEnquiry[];
  page: number;
  limit: number;
  total: number;
};

const BASE_PATH = "/master/contact-enquiries";

export function fetchAdminContactEnquiries(query: AdminContactEnquiriesQuery, token: string) {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== "") params.set(key, String(value));
  });

  return apiFetch<AdminContactEnquiriesResponse>(`${BASE_PATH}?${params.toString()}`, {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function deleteAdminContactEnquiry(id: string, token: string) {
  return apiFetch<{ id: string }>(`${BASE_PATH}/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}
