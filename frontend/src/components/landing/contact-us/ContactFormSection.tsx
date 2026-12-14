"use client";

import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { Clock, Loader2, Mail, MapPin, Phone, Send, type LucideIcon } from "lucide-react";
import { HEADER_CONTACT } from "@/components/shared/layout/header-data";
import { useToast } from "@/components/shared/ui/ToastProvider";
import { createContactEnquiry } from "@/services/landing/contactEnquiry.service";
import { ApiError } from "@/services/apiClient";

type FormValues = {
  fullName: string;
  mobileNumber: string;
  email: string;
  city: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

type ContactChannel = {
  title: string;
  value: string;
  href?: string;
  icon: LucideIcon;
  fullRow?: boolean;
};

const INITIAL_VALUES: FormValues = {
  fullName: "",
  mobileNumber: "",
  email: "",
  city: "",
  message: "",
};

const CONTACT_CHANNELS: ContactChannel[] = [
  {
    title: "Call us",
    value: HEADER_CONTACT.phoneDisplay,
    href: `tel:${HEADER_CONTACT.phoneHref}`,
    icon: Phone,
  },
  {
    title: "Email us",
    value: HEADER_CONTACT.email,
    href: `mailto:${HEADER_CONTACT.email}`,
    icon: Mail,
  },
  {
    title: "Working hours",
    value: "Mon - Sun, 10:00 AM to 7:00 PM",
    icon: Clock,
    fullRow: true,
  },
  {
    title: "Address",
    value: HEADER_CONTACT.address,
    icon: MapPin,
    fullRow: true,
  },
];

const FIELD_CLASSES =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:ring-2";

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.fullName.trim()) errors.fullName = "Please enter your full name";
  if (!/^\d{10}$/.test(values.mobileNumber.trim())) {
    errors.mobileNumber = "Mobile number must be 10 digits";
  }
  if (values.email.trim() && !/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address";
  }
  if (!values.message.trim()) errors.message = "Please tell us how we can help";
  return errors;
}

const SUCCESS_MESSAGE = "Thank you! Your message has been sent. We will get back to you shortly.";
const FALLBACK_ERROR = "We could not send your message. Please try again.";

type FieldProps = {
  id: keyof FormValues;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
};

function Field({ id, label, required = false, error, children }: FieldProps) {
  return (
    <div className="w-full min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
        {required && <span className="text-red-500"> *</span>}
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

export function ContactFormSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleChange =
    (key: keyof FormValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const next = key === "mobileNumber" ? event.target.value.replace(/\D/g, "") : event.target.value;
      setValues((prev) => ({ ...prev, [key]: next }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await createContactEnquiry(values);
      setValues(INITIAL_VALUES);
      showToast(SUCCESS_MESSAGE);
    } catch (failure: unknown) {
      if (failure instanceof ApiError && failure.fields) setErrors(failure.fields);
      showToast(failure instanceof ApiError ? failure.message : FALLBACK_ERROR, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClass = (key: keyof FormValues) =>
    `${FIELD_CLASSES} ${
      errors[key]
        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
        : "border-slate-200 focus:border-sky-500 focus:ring-sky-500/20"
    }`;

  return (
    <section
      aria-labelledby="contact-form-title"
      className="relative w-full py-10 lg:py-16"
    >
      <div className="mx-auto grid w-full max-w-360 gap-6 px-3 sm:px-6 lg:grid-cols-[5fr_7fr] lg:gap-8 lg:px-8">
        <aside className="relative overflow-hidden rounded-3xl bg-linear-to-r-navy-blue p-6 shadow-xl shadow-slate-900/20 sm:p-8">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.35),transparent_60%)]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full border-28 border-white/5"
            aria-hidden
          />
          <div className="relative">
            <h2 className="text-xl font-bold text-white sm:text-2xl">Reach us directly</h2>
            <p className="mt-2 text-sm leading-relaxed text-sky-100">
              Prefer a quick chat? Pick the channel that suits you and we will take it from there.
            </p>

            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CONTACT_CHANNELS.map(({ title, value, href, icon: Icon, fullRow }) => {
                const content = (
                  <>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-sky-500 to-sky-400 text-white shadow-lg shadow-sky-500/30">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <span className="mt-4 block min-w-0">
                      <span className="block text-xs font-semibold tracking-wide text-sky-200 uppercase">
                        {title}
                      </span>
                      <span className="mt-1 block text-sm font-semibold wrap-break-word text-white">
                        {value}
                      </span>
                    </span>
                  </>
                );
                const itemClass =
                  "flex h-full flex-col rounded-2xl bg-white/10 p-5 ring-1 ring-white/10 backdrop-blur-sm transition";
                return (
                  <li key={title} className={fullRow ? "sm:col-span-2" : undefined}>
                    {href ? (
                      <a href={href} className={`${itemClass} hover:bg-white/20`}>
                        {content}
                      </a>
                    ) : (
                      <div className={itemClass}>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xl shadow-slate-900/10 sm:p-8">
          <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold tracking-wide text-sky-700 uppercase">
            Send an enquiry
          </span>
          <h2
            id="contact-form-title"
            className="mt-3 text-2xl leading-tight font-bold text-navy-blue sm:text-3xl"
          >
            How can we <span className="text-sky-500">help you?</span>
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Fields marked with * are required.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field id="fullName" label="Full name" required error={errors.fullName}>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                maxLength={150}
                placeholder="e.g. Rahul Sharma"
                value={values.fullName}
                onChange={handleChange("fullName")}
                className={fieldClass("fullName")}
              />
            </Field>
            <Field id="mobileNumber" label="Mobile number" required error={errors.mobileNumber}>
              <input
                id="mobileNumber"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                placeholder="10 digit mobile number"
                value={values.mobileNumber}
                onChange={handleChange("mobileNumber")}
                className={fieldClass("mobileNumber")}
              />
            </Field>
            <Field id="email" label="Email address" error={errors.email}>
              <input
                id="email"
                type="email"
                autoComplete="email"
                maxLength={150}
                placeholder="you@example.com"
                value={values.email}
                onChange={handleChange("email")}
                className={fieldClass("email")}
              />
            </Field>
            <Field id="city" label="City" error={errors.city}>
              <input
                id="city"
                type="text"
                autoComplete="address-level2"
                maxLength={100}
                placeholder="Where are you looking?"
                value={values.city}
                onChange={handleChange("city")}
                className={fieldClass("city")}
              />
            </Field>
            <div className="sm:col-span-2">
              <Field id="message" label="Message" required error={errors.message}>
                <textarea
                  id="message"
                  rows={5}
                  maxLength={1000}
                  placeholder="Tell us a little about what you need"
                  value={values.message}
                  onChange={handleChange("message")}
                  className={`${fieldClass("message")} resize-none`}
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-linear-to-r from-sky-500 to-sky-400 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:from-sky-600 hover:to-sky-500 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {isSubmitting ? "Sending..." : "Send message"}
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                ) : (
                  <Send
                    className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
