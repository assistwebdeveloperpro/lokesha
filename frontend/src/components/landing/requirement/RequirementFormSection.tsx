"use client";

import Link from "next/link";
import { Send } from "lucide-react";
import { useLayoutEffect, useMemo, useRef, useState, type ChangeEvent, type ReactNode, type SubmitEvent } from "react";
import CustomDropdown, { type DropdownOption } from "@/components/shared/CustomDropdown";
import { DEFAULT_SELECTED_CITY } from "@/components/shared/layout/city-selector/citySelector.shared";
import LoadingLabel from "@/components/shared/ui/LoadingLabel";
import { useToast } from "@/components/shared/ui/ToastProvider";
import { WhatsAppIcon } from "@/components/shared/ui/WhatsAppIcon";
import type { PropertyTypeId } from "@/components/shared/post-property/config/postPropertyForm.shared";
import { INDIAN_CITIES } from "@/data/indianCities";
import { useIsClient } from "@/hooks/useIsClient";
import {
  RequirementLocalityField,
  RequirementSubtypeField,
} from "@/components/landing/property-search/property-list/PropertySearchShareRequirementCard";
import { ApiError } from "@/services/apiClient";
import { submitPropertyRequirement } from "@/services/landing/propertySearch.service";
import { connectSeller } from "@/services/shared/auth.service";
import { clearSession, getToken } from "@/services/session";
import { RequirementOtpModal } from "./RequirementOtpModal";
import {
  BEDROOM_OPTIONS,
  CONSTRUCTION_STATUS_DROPDOWN_OPTIONS,
  LISTING_TYPE_OPTIONS,
  PROPERTY_TYPE_OPTIONS,
  REQUIREMENT_DESCRIPTION_MAX_LENGTH,
  SUBMITTED_AS_OPTIONS,
  createInitialValues,
  getSubTypeOptions,
  hasBedroomsField,
  toRequirementPayload,
  validateRequirement,
  type RequirementFormErrors,
  type RequirementFormValues,
  type RequirementSubmittedAs,
} from "./requirementForm.shared";

const FIELD_CLASSES =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:ring-2";

const DROPDOWN_MENU =
  "z-50 max-h-60 overflow-auto rounded-xl border border-slate-200 bg-white py-1 shadow-lg shadow-slate-900/10";

const CITY_OPTIONS: DropdownOption[] = INDIAN_CITIES.map((name) => ({ value: name, label: name }));

const AMOUNT_FORMATTER = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

const SUBMIT_FAILED_MESSAGE = "Unable to submit your requirement. Please try again.";
const OTP_FAILED_MESSAGE = "Unable to send OTP. Please try again.";
const SESSION_EXPIRED_MESSAGE = "Your session has expired. Please fill in your details to continue.";

const withPlaceholder = (placeholder: string, options: DropdownOption[]): DropdownOption[] => [
  { value: "", label: placeholder },
  ...options,
];

const getErrorMessage = (error: unknown, fallback: string) =>
  error instanceof ApiError ? (error.errors?.[0] ?? error.message) : fallback;

const inputClass = (hasError: boolean) =>
  `${FIELD_CLASSES} ${
    hasError
      ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
      : "border-slate-200 focus:border-sky-500 focus:ring-sky-500/20"
  }`;

type FieldProps = {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
};

function Field({ id, label, required = false, error, hint, children }: FieldProps) {
  return (
    <div className="w-full min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-700">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>
      {children}
      {error ? (
        <p className="mt-1 text-xs text-red-500" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1 text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
}

type RadioOptionProps = {
  name: string;
  value: string;
  label: string;
  checked: boolean;
  onChange: () => void;
  large?: boolean;
};

function RadioOption({ name, value, label, checked, onChange, large = false }: RadioOptionProps) {
  return (
    <label
      className={`flex min-h-11 cursor-pointer items-center gap-2.5 font-medium text-slate-700 ${
        large ? "text-lg font-semibold text-slate-900" : "text-sm"
      }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className={`shrink-0 cursor-pointer ${large ? "h-5 w-5" : "h-4 w-4"}`}
      />
      {label}
    </label>
  );
}

type RangeFieldProps = {
  idPrefix: string;
  label: string;
  required?: boolean;
  error?: string;
  prefix?: string;
  min: string;
  max: string;
  groupDigits?: boolean;
  onMinChange: (value: string) => void;
  onMaxChange: (value: string) => void;
};

function RangeField({
  idPrefix,
  label,
  required,
  error,
  prefix,
  min,
  max,
  groupDigits = false,
  onMinChange,
  onMaxChange,
}: RangeFieldProps) {
  const className = `${inputClass(Boolean(error))} ${prefix ? "pl-8" : ""}`;
  const pendingCaret = useRef<{ element: HTMLInputElement; digits: number } | null>(null);

  // Reformatting resets the caret to the end, so put it back after the same digit
  useLayoutEffect(() => {
    const pending = pendingCaret.current;
    pendingCaret.current = null;
    if (!pending || document.activeElement !== pending.element) return;

    const { element, digits } = pending;
    let position = 0;
    let seen = 0;
    while (position < element.value.length && seen < digits) {
      if (/\d/.test(element.value[position])) seen += 1;
      position += 1;
    }
    element.setSelectionRange(position, position);
  });

  const toDigits = (handler: (value: string) => void) => (event: ChangeEvent<HTMLInputElement>) => {
    const { value, selectionStart } = event.target;
    const next = value.replace(/\D/g, "").slice(0, 12);
    const digitsBeforeCaret = value.slice(0, selectionStart ?? value.length).replace(/\D/g, "").length;
    pendingCaret.current = { element: event.target, digits: Math.min(digitsBeforeCaret, next.length) };
    handler(next);
  };
  const display = (value: string) => (value && groupDigits ? AMOUNT_FORMATTER.format(Number(value)) : value);
  const inputs = [
    { id: `${idPrefix}-min`, placeholder: "Min", value: min, onChange: onMinChange },
    { id: `${idPrefix}-max`, placeholder: "Max", value: max, onChange: onMaxChange },
  ];

  return (
    <Field id={`${idPrefix}-min`} label={label} required={required} error={error}>
      <div className="flex items-center gap-2">
        {inputs.map((input, index) => (
          <div key={input.id} className="flex min-w-0 flex-1 items-center gap-2">
            {index === 1 ? <span className="shrink-0 text-xs font-medium text-slate-500">to</span> : null}
            <div className="relative min-w-0 flex-1">
              {prefix ? (
                <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm text-slate-500">
                  {prefix}
                </span>
              ) : null}
              <input
                id={input.id}
                type="text"
                inputMode="numeric"
                autoComplete="off"
                placeholder={input.placeholder}
                aria-label={`${label} ${input.placeholder}`}
                value={display(input.value)}
                onChange={toDigits(input.onChange)}
                className={className}
              />
            </div>
          </div>
        ))}
      </div>
    </Field>
  );
}

export function RequirementFormSection() {
  const { showToast } = useToast();
  const isClient = useIsClient();
  const [values, setValues] = useState<RequirementFormValues>(() => createInitialValues(DEFAULT_SELECTED_CITY));
  const [errors, setErrors] = useState<RequirementFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otpSession, setOtpSession] = useState<{ draft: RequirementFormValues; email: string } | null>(null);

  // The token is read on every render, so the contact fields leave as soon as the user logs in
  const isLoggedIn = isClient && Boolean(getToken());
  const subTypeOptions = useMemo(() => getSubTypeOptions(values.propertyType), [values.propertyType]);

  const update = <K extends keyof RequirementFormValues>(key: K, value: RequirementFormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const clearError = (key: keyof RequirementFormErrors) => setErrors((current) => ({ ...current, [key]: undefined }));

  const submit = async (draft: RequirementFormValues, token: string) => {
    setIsSubmitting(true);
    try {
      const { message } = await submitPropertyRequirement(toRequirementPayload(draft), token);
      showToast(message);
      setValues(createInitialValues(draft.city));
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        clearSession();
        showToast(SESSION_EXPIRED_MESSAGE, "error");
        return;
      }
      showToast(getErrorMessage(error, SUBMIT_FAILED_MESSAGE), "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  // The code goes to the email, and nothing is saved until it is verified
  const sendOtp = async (draft: RequirementFormValues) => {
    const response = await connectSeller({
      name: draft.name.trim(),
      email: draft.email.trim(),
      mobile_number: draft.mobile,
      agreed_to_terms: draft.agreed,
    });
    setOtpSession({ draft, email: response.email ?? draft.email.trim() });
    showToast(response.message);
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validateRequirement(values, isLoggedIn);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const token = getToken();
    if (token) {
      await submit(values, token);
      return;
    }

    setIsSubmitting(true);
    try {
      await sendOtp(values);
    } catch (error) {
      showToast(getErrorMessage(error, OTP_FAILED_MESSAGE), "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    if (!otpSession) return;
    try {
      await sendOtp(otpSession.draft);
    } catch (error) {
      showToast(getErrorMessage(error, OTP_FAILED_MESSAGE), "error");
    }
  };

  const handleVerified = (token: string) => {
    if (!otpSession) return;
    const { draft } = otpSession;
    setOtpSession(null);
    void submit(draft, token);
  };

  return (
    <section aria-labelledby="requirement-form-title" className="relative w-full px-3 py-10 sm:px-6 lg:py-16">
      <div className="mx-auto w-full max-w-5xl rounded-3xl border border-sky-100 bg-white p-6 shadow-xl shadow-slate-900/10 sm:p-8">
        <h1 id="requirement-form-title" className="text-2xl leading-tight font-bold text-sky-400 sm:text-3xl">
          Share Your Requirements
        </h1>

        <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
          <div role="radiogroup" aria-label="Requirement type" className="flex items-center gap-8 sm:col-span-2">
            {LISTING_TYPE_OPTIONS.map(({ value, label }) => (
              <RadioOption
                key={value}
                large
                name="requirement-listing-type"
                value={value}
                label={label}
                checked={values.listingType === value}
                onChange={() => update("listingType", value)}
              />
            ))}
          </div>

          <Field id="requirement-city" label="City">
            <CustomDropdown
              id="requirement-city"
              ariaLabel="City"
              variant="boxed"
              searchable
              searchPlaceholder="Search city"
              value={values.city}
              options={CITY_OPTIONS}
              menuClassName={DROPDOWN_MENU}
              onChange={(city) => {
                setValues((current) => ({ ...current, city, localities: [] }));
                clearError("localities");
              }}
            />
          </Field>

          <Field id="requirement-locality" label="Locality" required>
            <RequirementLocalityField
              key={values.city}
              city={values.city}
              localities={values.localities}
              hasError={Boolean(errors.localities)}
              onChange={(localities) => {
                update("localities", localities);
                if (localities.length > 0) clearError("localities");
              }}
            />
          </Field>

          <Field id="requirement-property-type" label="Property Type">
            <CustomDropdown
              id="requirement-property-type"
              ariaLabel="Property type"
              variant="boxed"
              value={values.propertyType}
              options={withPlaceholder("Select Property Type", PROPERTY_TYPE_OPTIONS)}
              menuClassName={DROPDOWN_MENU}
              onChange={(propertyType) =>
                setValues((current) => ({
                  ...current,
                  propertyType: propertyType as PropertyTypeId | "",
                  subTypes: [],
                  bedrooms: "",
                }))
              }
            />
          </Field>

          <Field id="requirement-sub-type" label="Sub Type">
            <RequirementSubtypeField
              key={values.propertyType}
              options={subTypeOptions}
              selected={values.subTypes}
              onChange={(subTypes) => update("subTypes", subTypes)}
            />
          </Field>

          <div className="sm:col-span-2">
            <RangeField
              idPrefix="requirement-budget"
              label="Budget"
              required
              prefix="₹"
              error={errors.budget}
              min={values.budgetMin}
              max={values.budgetMax}
              groupDigits
              onMinChange={(value) => {
                update("budgetMin", value);
                clearError("budget");
              }}
              onMaxChange={(value) => {
                update("budgetMax", value);
                clearError("budget");
              }}
            />
          </div>

          <div
            className={`grid gap-5 sm:col-span-2 ${
              hasBedroomsField(values.propertyType) ? "lg:grid-cols-[1fr_1fr_1.6fr]" : "lg:grid-cols-2"
            }`}
          >
            <Field id="requirement-construction-status" label="Construction Status">
              <CustomDropdown
                id="requirement-construction-status"
                ariaLabel="Construction status"
                variant="boxed"
                value={values.constructionStatus}
                options={withPlaceholder("Construction Status", CONSTRUCTION_STATUS_DROPDOWN_OPTIONS)}
                menuClassName={DROPDOWN_MENU}
                onChange={(status) => update("constructionStatus", status)}
              />
            </Field>

            {hasBedroomsField(values.propertyType) ? (
              <Field id="requirement-bedrooms" label="Bedrooms">
                <CustomDropdown
                  id="requirement-bedrooms"
                  ariaLabel="Bedrooms"
                  variant="boxed"
                  value={values.bedrooms}
                  options={withPlaceholder("Select Bedrooms", BEDROOM_OPTIONS)}
                  menuClassName={DROPDOWN_MENU}
                  onChange={(bedrooms) => update("bedrooms", bedrooms)}
                />
              </Field>
            ) : null}

            <RangeField
              idPrefix="requirement-area"
              label="Area in sq.ft."
              error={errors.area}
              min={values.areaMin}
              max={values.areaMax}
              onMinChange={(value) => {
                update("areaMin", value);
                clearError("area");
              }}
              onMaxChange={(value) => {
                update("areaMax", value);
                clearError("area");
              }}
            />
          </div>

          <div className="sm:col-span-2">
            <Field id="requirement-description" label="Requirement Description" required error={errors.description}>
              <textarea
                id="requirement-description"
                rows={5}
                maxLength={REQUIREMENT_DESCRIPTION_MAX_LENGTH}
                placeholder="Tell us a little about the property you need"
                value={values.description}
                onChange={(event) => {
                  update("description", event.target.value);
                  if (event.target.value.trim()) clearError("description");
                }}
                className={`${inputClass(Boolean(errors.description))} resize-none`}
              />
              <p className="mt-1 text-right text-xs text-slate-500">
                {values.description.length}/{REQUIREMENT_DESCRIPTION_MAX_LENGTH}
              </p>
            </Field>
          </div>

          {!isLoggedIn ? (
          <fieldset className="sm:col-span-2">
            <legend className="mb-1.5 text-sm font-medium text-slate-700">
              I am<span className="text-red-500"> *</span>
            </legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {SUBMITTED_AS_OPTIONS.map(({ value, label }) => (
                <RadioOption
                  key={value}
                  name="requirement-submitted-as"
                  value={value}
                  label={label}
                  checked={values.submittedAs === value}
                  onChange={() => {
                    update("submittedAs", value as RequirementSubmittedAs);
                    clearError("submittedAs");
                  }}
                />
              ))}
            </div>
            {errors.submittedAs ? (
              <p className="mt-1 text-xs text-red-500" role="alert">
                {errors.submittedAs}
              </p>
            ) : null}
          </fieldset>
          ) : null}

          {!isLoggedIn ? (
            <>
              <div className="grid gap-5 sm:col-span-2 lg:grid-cols-3">
                <Field id="requirement-name" label="Name" required error={errors.name}>
                  <input
                    id="requirement-name"
                    type="text"
                    autoComplete="name"
                    maxLength={150}
                    placeholder="Enter Your Full name"
                    value={values.name}
                    onChange={(event) => {
                      update("name", event.target.value);
                      clearError("name");
                    }}
                    className={inputClass(Boolean(errors.name))}
                  />
                </Field>
                <Field id="requirement-email" label="Email" required error={errors.email}>
                  <input
                    id="requirement-email"
                    type="email"
                    autoComplete="email"
                    maxLength={150}
                    placeholder="Enter Your Email"
                    value={values.email}
                    onChange={(event) => {
                      update("email", event.target.value);
                      clearError("email");
                    }}
                    className={inputClass(Boolean(errors.email))}
                  />
                </Field>
                <Field id="requirement-mobile" label="Mobile Number" required error={errors.mobile}>
                  <input
                    id="requirement-mobile"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={10}
                    placeholder="Enter Mobile Number"
                    value={values.mobile}
                    onChange={(event) => {
                      update("mobile", event.target.value.replace(/\D/g, ""));
                      clearError("mobile");
                    }}
                    className={inputClass(Boolean(errors.mobile))}
                  />
                </Field>
              </div>

              <div className="space-y-3 sm:col-span-2">
                <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={values.whatsappUpdates}
                    onChange={(event) => update("whatsappUpdates", event.target.checked)}
                    className="h-4 w-4 shrink-0 cursor-pointer accent-navy-blue"
                  />
                  <span className="inline-flex items-center gap-1.5">
                    <WhatsAppIcon className="h-4 w-4 fill-[#25D366]" />
                    Please send me notifications on WhatsApp
                  </span>
                </label>

                <div>
                  <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={values.agreed}
                      onChange={(event) => {
                        update("agreed", event.target.checked);
                        clearError("agreed");
                      }}
                      className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-navy-blue"
                    />
                    <span>
                      I agree to Lokesha&apos;s <span className="font-semibold text-navy-blue">Terms of use</span>,{" "}
                      <Link href="/privacy-policy" target="_blank" className="font-semibold text-navy-blue underline">
                        Privacy Policy
                      </Link>{" "}
                      &amp; <span className="font-semibold text-navy-blue">Cookie Policy</span>.
                    </span>
                  </label>
                  {errors.agreed ? (
                    <p className="mt-1 text-xs text-red-500" role="alert">
                      {errors.agreed}
                    </p>
                  ) : null}
                </div>
              </div>
            </>
          ) : null}

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-linear-to-r from-sky-500 to-sky-400 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:from-sky-600 hover:to-sky-500 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              <LoadingLabel isLoading={isSubmitting} loadingText="Submitting...">
                <Send
                  className="ml-2 inline h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
                Submit requirement
              </LoadingLabel>
            </button>
          </div>
        </form>
      </div>

      {otpSession ? (
        <RequirementOtpModal
          email={otpSession.email}
          mobile={otpSession.draft.mobile}
          onClose={() => setOtpSession(null)}
          onResend={handleResend}
          onVerified={handleVerified}
        />
      ) : null}
    </section>
  );
}
