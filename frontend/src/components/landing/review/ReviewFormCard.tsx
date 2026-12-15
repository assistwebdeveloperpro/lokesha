"use client";

import { Loader2, Star } from "lucide-react";
import { useState, type ChangeEvent, type ReactNode, type SubmitEvent } from "react";
import { useToast } from "@/components/shared/ui/ToastProvider";
import { ApiError } from "@/services/apiClient";
import { createReview } from "@/services/landing/review.service";
import {
  DEFAULT_RATING,
  INITIAL_REVIEW_VALUES,
  MAX_RATING,
  RATING_LABELS,
  validateReview,
  type ReviewFormErrors,
  type ReviewFormValues,
} from "./reviewForm.shared";

const SUCCESS_MESSAGE = "Thank you for sharing your feedback! A confirmation has been sent to your email.";
const FALLBACK_ERROR = "We could not submit your review. Please try again.";

const FIELD_CLASSES =
  "w-full border-0 border-b bg-transparent px-0.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400";

type FieldProps = {
  id: keyof ReviewFormValues;
  label: string;
  error?: string;
  children: ReactNode;
};

function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="w-full min-w-0">
      <label htmlFor={id} className="block text-sm font-semibold text-navy-blue">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1 text-xs text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

type StarRatingProps = {
  value: number;
  onChange: (rating: number) => void;
};

function StarRating({ value, onChange }: StarRatingProps) {
  const [hovered, setHovered] = useState(0);
  const active = hovered || value;

  return (
    <div className="mt-4 flex flex-col items-center gap-1" onMouseLeave={() => setHovered(0)}>
      <div role="radiogroup" aria-label="Overall rating" className="flex items-center gap-2">
        {Array.from({ length: MAX_RATING }, (_, index) => {
          const rating = index + 1;
          return (
            <button
              key={rating}
              type="button"
              role="radio"
              aria-checked={rating === value}
              aria-label={`${rating} ${rating === 1 ? "star" : "stars"}`}
              onClick={() => onChange(rating)}
              onMouseEnter={() => setHovered(rating)}
              className="cursor-pointer rounded p-0.5 transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-sky-500/40 focus-visible:outline-none"
            >
              <Star
                className={`h-9 w-9 transition-colors sm:h-10 sm:w-10 ${
                  rating <= active ? "fill-sky-500 text-sky-500" : "fill-slate-200 text-slate-200"
                }`}
                aria-hidden
              />
            </button>
          );
        })}
      </div>
      <p className="text-xs font-medium text-slate-500" aria-live="polite">
        {RATING_LABELS[active - 1]}
      </p>
    </div>
  );
}

export function ReviewFormCard() {
  const [rating, setRating] = useState(DEFAULT_RATING);
  const [values, setValues] = useState<ReviewFormValues>(INITIAL_REVIEW_VALUES);
  const [errors, setErrors] = useState<ReviewFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleChange =
    (key: keyof ReviewFormValues) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const next = key === "mobileNumber" ? event.target.value.replace(/\D/g, "") : event.target.value;
      setValues((prev) => ({ ...prev, [key]: next }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validateReview(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await createReview({ rating, ...values });
      setValues(INITIAL_REVIEW_VALUES);
      setRating(DEFAULT_RATING);
      showToast(SUCCESS_MESSAGE);
    } catch (failure: unknown) {
      if (failure instanceof ApiError && failure.fields) setErrors(failure.fields);
      showToast(failure instanceof ApiError ? failure.message : FALLBACK_ERROR, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClass = (key: keyof ReviewFormValues) =>
    `${FIELD_CLASSES} ${errors[key] ? "border-red-500" : "border-slate-200 focus:border-sky-500"}`;

  return (
    <section
      aria-labelledby="review-title"
      className="relative w-full overflow-hidden border-b border-sky-200 bg-linear-to-br from-sky-100 via-sky-50 to-sky-100 px-3 py-10 sm:px-6 lg:py-16"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(14,165,233,0.18)_1px,transparent_1px)] bg-size-[22px_22px] mask-[radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-28 -left-28 h-80 w-80 rounded-full bg-sky-300/40 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 -bottom-28 h-96 w-96 rounded-full border-40 border-sky-200/60"
        aria-hidden
      />
      <div className="relative mx-auto w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl shadow-slate-900/10 ring-1 ring-sky-100 sm:p-7">
        <h1 id="review-title" className="text-2xl font-bold text-navy-blue sm:text-3xl">
          Share Your Experience
        </h1>
        <p className="mt-1 text-sm text-slate-700">Your feedback helps us improve Lokesha for everyone.</p>

        <form onSubmit={handleSubmit} noValidate className="mt-5">
          <p className="text-base text-slate-900">Overall Rating</p>
          <StarRating value={rating} onChange={setRating} />

          <div className="mt-6 space-y-5">
            <Field id="name" label="Your Name" error={errors.name}>
              <input
                id="name"
                type="text"
                autoComplete="name"
                maxLength={150}
                placeholder="Enter your name"
                value={values.name}
                onChange={handleChange("name")}
                className={fieldClass("name")}
              />
            </Field>
            <Field id="mobileNumber" label="Mobile Number" error={errors.mobileNumber}>
              <input
                id="mobileNumber"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                placeholder="Enter your mobile number"
                value={values.mobileNumber}
                onChange={handleChange("mobileNumber")}
                className={fieldClass("mobileNumber")}
              />
            </Field>
            <Field id="email" label="Email" error={errors.email}>
              <input
                id="email"
                type="email"
                autoComplete="email"
                maxLength={150}
                placeholder="Enter your email"
                value={values.email}
                onChange={handleChange("email")}
                className={fieldClass("email")}
              />
            </Field>
            <Field id="description" label="Your Review (Optional)" error={errors.description}>
              <textarea
                id="description"
                rows={5}
                maxLength={1000}
                placeholder="Tell us about your experience..."
                value={values.description}
                onChange={handleChange("description")}
                className={`${fieldClass("description")} resize-none`}
              />
            </Field>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-r-navy-blue px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Submitting..." : "Submit Review"}
            {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
          </button>
        </form>
      </div>
    </section>
  );
}
