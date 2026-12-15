export const DEFAULT_RATING = 5;
export const MAX_RATING = 5;

export type ReviewFormValues = {
  name: string;
  mobileNumber: string;
  email: string;
  description: string;
};

export type ReviewFormErrors = Partial<Record<keyof ReviewFormValues, string>>;

export const INITIAL_REVIEW_VALUES: ReviewFormValues = {
  name: "",
  mobileNumber: "",
  email: "",
  description: "",
};

export const RATING_LABELS = ["Poor", "Fair", "Good", "Very good", "Excellent"] as const;

export function validateReview(values: ReviewFormValues): ReviewFormErrors {
  const errors: ReviewFormErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your name";
  if (!/^\d{10}$/.test(values.mobileNumber.trim())) errors.mobileNumber = "Mobile number must be 10 digits";
  if (!values.email.trim()) errors.email = "Please enter your email address";
  else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = "Please enter a valid email address";
  return errors;
}
