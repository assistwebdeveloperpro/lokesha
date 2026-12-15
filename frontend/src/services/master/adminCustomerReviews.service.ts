import { apiFetch } from "../apiClient";

export type AdminCustomerReview = {
  id: string;
  name: string;
  email: string;
  mobileNumber: string;
  rating: number;
  description: string | null;
  createdAt: string;
};

export type AdminCustomerReviewsQuery = {
  page: number;
  limit: number;
};

export type AdminCustomerReviewsResponse = {
  items: AdminCustomerReview[];
  page: number;
  limit: number;
  total: number;
};

export function fetchAdminCustomerReviews({ page, limit }: AdminCustomerReviewsQuery, token: string) {
  const params = new URLSearchParams({ page: String(page), limit: String(limit) });

  return apiFetch<AdminCustomerReviewsResponse>(`/master/customer-reviews?${params.toString()}`, {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });
}
