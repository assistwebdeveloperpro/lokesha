import CustomDropdown, { type DropdownOption } from "./CustomDropdown";

type FloatingInputProps = {
  id: string;
  label?: React.ReactNode;
  ariaLabel?: string;
  type?: string;
  variant?: "boxed" | "underline";
  rightSlot?: React.ReactNode;
  options?: DropdownOption[];
  defaultValue?: string;
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  error?: string;
  invalid?: boolean;
  prominentLabel?: boolean;
  compactProminentLabel?: boolean;
  staticLabel?: boolean;
  blackText?: boolean;
  mutedText?: boolean;
  dropdownMenuClassName?: string;
  accentColor?: "sky" | "teal";
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  min?: string;
  max?: string;
  maxLength?: number;
  readOnly?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  placeholderClassName?: string;
  inputClassName?: string;
};

const staticLabelClasses = "mb-1.5 block text-sm font-medium text-slate-700";

export default function FloatingInput({
  id,
  label,
  ariaLabel,
  type = "text",
  variant = "boxed",
  rightSlot,
  options,
  defaultValue,
  value,
  placeholder,
  onChange,
  error,
  invalid = false,
  prominentLabel = false,
  compactProminentLabel = false,
  staticLabel = false,
  blackText = false,
  mutedText = false,
  dropdownMenuClassName,
  accentColor = "sky",
  inputMode,
  autoComplete,
  min,
  max,
  maxLength,
  readOnly = false,
  searchable = false,
  searchPlaceholder,
  placeholderClassName,
  inputClassName,
}: FloatingInputProps) {
  const focusBorder =
    accentColor === "teal" ? "focus:border-teal-600" : "focus:border-sky-600";
  const focusRing =
    accentColor === "teal"
      ? "focus:border-teal-500 focus:ring-teal-500/20"
      : "focus:border-sky-500 focus:ring-sky-500/20";
  const focusLabel =
    accentColor === "teal"
      ? "peer-focus:text-teal-700 peer-not-placeholder-shown:text-teal-700"
      : "peer-focus:text-sky-700 peer-not-placeholder-shown:text-sky-700";
  const prominentUnderlineLabelClasses = prominentLabel
    ? blackText
      ? compactProminentLabel
        ? "pointer-events-none absolute left-0 top-5 origin-left text-sm font-medium text-black transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-focus:top-0.5 peer-focus:text-black peer-not-placeholder-shown:top-0.5 peer-not-placeholder-shown:text-sm peer-not-placeholder-shown:font-semibold peer-not-placeholder-shown:text-black"
        : "pointer-events-none absolute left-0 top-5 origin-left text-base font-medium text-black transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-focus:top-0.5 peer-focus:text-black peer-not-placeholder-shown:top-0.5 peer-not-placeholder-shown:text-base peer-not-placeholder-shown:font-semibold peer-not-placeholder-shown:text-black"
      : compactProminentLabel
        ? "pointer-events-none absolute left-0 top-5 origin-left text-sm font-medium text-slate-700 transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-focus:top-0.5 peer-focus:text-slate-900 peer-not-placeholder-shown:top-0.5 peer-not-placeholder-shown:text-sm peer-not-placeholder-shown:font-semibold peer-not-placeholder-shown:text-slate-900"
        : "pointer-events-none absolute left-0 top-5 origin-left text-base font-medium text-slate-700 transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-focus:top-0.5 peer-focus:text-slate-900 peer-not-placeholder-shown:top-0.5 peer-not-placeholder-shown:text-base peer-not-placeholder-shown:font-semibold peer-not-placeholder-shown:text-slate-900"
    : "pointer-events-none absolute left-0 top-5 origin-left text-sm font-medium text-slate-500 transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:scale-[0.85] peer-focus:text-slate-700 peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:scale-[0.85] peer-not-placeholder-shown:font-medium peer-not-placeholder-shown:text-slate-700";
  const isUnderline = variant === "underline";
  const isSelect = Boolean(options?.length);
  const hasError = Boolean(error) || invalid;
  const fieldTextColor = blackText
    ? "text-black font-medium"
    : mutedText
      ? "text-slate-600 font-medium"
      : "text-slate-900 font-medium";
  const hideNumberSpinnerClasses =
    type === "number"
      ? "[appearance:textfield] [-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:m-0 [&::-webkit-outer-spin-button]:m-0"
      : "";

  const underlineFieldClasses = `w-full border-0 border-b bg-transparent px-0 pb-2.5 text-sm ${fieldTextColor} outline-none transition-colors ${
    staticLabel ? "pt-2" : prominentLabel ? "pt-7" : "pt-6"
  } ${
    hasError
      ? "border-red-500 focus:border-red-500"
      : `border-slate-300 ${focusBorder}`
  } ${readOnly ? "cursor-default text-slate-500" : ""}`;

  if (isSelect) {
    return (
      <div className="w-full min-w-0">
        <CustomDropdown
          id={id}
          label={label}
          ariaLabel={ariaLabel}
          options={options!}
          defaultValue={defaultValue}
          value={value}
          onChange={onChange}
          hasError={hasError}
          variant={variant}
          prominentLabel={prominentLabel}
          compactProminentLabel={compactProminentLabel}
          staticLabel={staticLabel}
          blackText={blackText}
          mutedText={mutedText}
          menuClassName={dropdownMenuClassName}
          accentColor={accentColor}
          searchable={searchable}
          searchPlaceholder={searchPlaceholder}
          placeholderClassName={placeholderClassName}
        />
        {error && (
          <p className="mt-1 text-xs text-red-500" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }

  if (staticLabel && isUnderline) {
    return (
      <div className="w-full min-w-0">
        {label && (
          <label htmlFor={id} className={staticLabelClasses}>
            {label}
          </label>
        )}
        <div className="relative">
          <input
            id={id}
            type={type}
            value={value}
            placeholder={placeholder}
            aria-invalid={hasError}
            inputMode={inputMode}
            autoComplete={autoComplete}
            min={min}
            max={max}
            maxLength={maxLength}
            readOnly={readOnly || (value !== undefined && !onChange)}
            onChange={onChange ? (e) => onChange(e.target.value) : undefined}
            className={`${underlineFieldClasses} ${hideNumberSpinnerClasses} placeholder:text-slate-400 ${inputClassName ?? ""}`}
          />
          {rightSlot && (
            <div className="absolute right-0 bottom-2.5">{rightSlot}</div>
          )}
        </div>
        {error && (
          <p className="mt-1 text-xs text-red-500" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="relative">
        <input
          id={id}
          type={type}
          placeholder=" "
          value={value}
          aria-invalid={hasError}
          inputMode={inputMode}
          autoComplete={autoComplete}
          min={min}
          max={max}
          maxLength={maxLength}
          readOnly={readOnly || (value !== undefined && !onChange)}
          onChange={onChange ? (e) => onChange(e.target.value) : undefined}
          className={
            isUnderline
              ? `peer ${underlineFieldClasses} ${hideNumberSpinnerClasses} placeholder:text-transparent`
              : `peer w-full rounded-xl border bg-white px-4 pb-2 pt-6 text-sm ${fieldTextColor} ${hideNumberSpinnerClasses} shadow-sm outline-none transition-all placeholder:text-transparent ${
                  hasError
                    ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                    : `border-slate-200 focus:ring-2 ${focusRing}`
                }`
          }
        />
        <label
          htmlFor={id}
          className={
            isUnderline
              ? prominentUnderlineLabelClasses
              : `pointer-events-none absolute left-4 top-3.5 origin-left text-sm font-medium text-slate-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:scale-[0.85] peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:scale-[0.85] peer-not-placeholder-shown:font-medium peer-not-placeholder-shown:text-slate-700 ${focusLabel}`
          }
        >
          {label}
        </label>
        {rightSlot && (
          <div
            className={`absolute right-0 ${isUnderline ? "bottom-2.5" : "top-1/2 -translate-y-1/2"}`}
          >
            {rightSlot}
          </div>
        )}
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
