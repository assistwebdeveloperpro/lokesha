import { apiFetch } from "../apiClient";

export type ContactEnquiryPayload = {
  fullName: string;
  mobileNumber: string;
  email: string;
  city: string;
  message: string;
};

export type ContactEnquiryResponse = {
  message: string;
  enquiry: { id: string; createdAt: string };
};

export function createContactEnquiry(payload: ContactEnquiryPayload) {
  return apiFetch<ContactEnquiryResponse>("/contact-enquiries", {
    method: "POST",
    body: payload,
  });
}
