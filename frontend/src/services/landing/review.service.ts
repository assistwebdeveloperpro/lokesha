import { apiFetch } from "../apiClient";

export type ReviewPayload = {
  rating: number;
  name: string;
  mobileNumber: string;
  email: string;
  description: string;
};

export type ReviewResponse = {
  message: string;
  review: { id: string; createdAt: string };
};

export function createReview(payload: ReviewPayload) {
  return apiFetch<ReviewResponse>("/reviews", {
    method: "POST",
    body: payload,
  });
}
