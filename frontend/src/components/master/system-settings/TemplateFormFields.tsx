"use client";

import {
  formatPlaceholder,
  TEMPLATE_LIMITS,
  type TemplateFormErrors,
  type TemplateFormState,
} from "./templatesShared";

type TemplateFormFieldsProps = {
  idPrefix: string;
  form: TemplateFormState;
  errors: TemplateFormErrors;
  placeholders: string[];
  disabled?: boolean;
  compact?: boolean;
  onChange: (field: keyof TemplateFormState, value: string) => void;
};

const controlClassName =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm font-normal text-slate-700 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 disabled:bg-slate-50";

type FieldProps = {
  id: string;
  label: string;
  value: string;
  maxLength: number;
  error?: string;
  disabled?: boolean;
  hint?: React.ReactNode;
  required?: boolean;
  onChange: (value: string) => void;
} & ({ multiline?: false; rows?: never; className?: string } | { multiline: true; rows: number; className?: string });

// Label sits above the control, the same for inputs and textareas
function Field({ id, label, value, maxLength, error, disabled, hint, required, multiline, rows, className = "", onChange }: FieldProps) {
  const sharedProps = {
    id,
    maxLength,
    value,
    disabled,
    "aria-required": required,
    "aria-invalid": Boolean(error),
    className: `${controlClassName} ${error ? "border-red-400" : "border-slate-200"} ${className}`,
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-slate-700">
          {label}
          {required ? <span className="ml-0.5 text-red-500" aria-hidden>*</span> : null}
        </label>
        {multiline ? (
          <span className="text-xs tabular-nums text-slate-400" aria-hidden>
            {value.length}/{maxLength}
          </span>
        ) : null}
      </div>
      {multiline ? (
        <textarea {...sharedProps} rows={rows} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input {...sharedProps} type="text" onChange={(event) => onChange(event.target.value)} />
      )}
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      ) : null}
      {hint}
    </div>
  );
}

export default function TemplateFormFields({ idPrefix, form, errors, placeholders, disabled = false, compact = false, onChange }: TemplateFormFieldsProps) {
  return (
    <div className={compact ? "space-y-6 lg:space-y-4" : "space-y-6"}>
      <div className={compact ? "space-y-6 lg:space-y-4" : "grid gap-6 sm:grid-cols-2 lg:gap-4"}>
        <Field
          id={`${idPrefix}-type`}
          required
          label="Template type"
          value={form.templateType}
          maxLength={TEMPLATE_LIMITS.templateType}
          disabled={disabled}
          error={errors.templateType}
          className="font-mono uppercase tracking-wide"
          onChange={(value) => onChange("templateType", value.toUpperCase())}
        />

        <Field
          id={`${idPrefix}-name`}
          required
          label="Template name"
          value={form.name}
          maxLength={TEMPLATE_LIMITS.name}
          disabled={disabled}
          error={errors.name}
          onChange={(value) => onChange("name", value)}
        />
      </div>

      <Field
        id={`${idPrefix}-regarding`}
        label="Regarding"
        value={form.regarding}
        maxLength={TEMPLATE_LIMITS.regarding}
        disabled={disabled}
        error={errors.regarding}
        onChange={(value) => onChange("regarding", value)}
      />

      <Field
        multiline
        id={`${idPrefix}-description`}
        label="Description"
        rows={2}
        value={form.description}
        maxLength={TEMPLATE_LIMITS.description}
        disabled={disabled}
        error={errors.description}
        className="resize-none"
        onChange={(value) => onChange("description", value)}
      />

      <Field
        multiline
        required
        id={`${idPrefix}-content`}
        label="Content"
        rows={compact ? 5 : 10}
        value={form.content}
        maxLength={TEMPLATE_LIMITS.content}
        disabled={disabled}
        error={errors.content}
        className="resize-y leading-relaxed"
        onChange={(value) => onChange("content", value)}
        hint={
          placeholders.length ? (
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-medium text-slate-500">Placeholders:</span>
              {placeholders.map((token) => (
                <code key={token} className="rounded-md border border-sky-100 bg-sky-50 px-2 py-0.5 font-mono text-xs text-sky-700">
                  {formatPlaceholder(token)}
                </code>
              ))}
            </div>
          ) : null
        }
      />
    </div>
  );
}
