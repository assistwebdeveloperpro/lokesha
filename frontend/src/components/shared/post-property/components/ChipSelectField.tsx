"use client";

import { useState } from "react";
import MoreOptionsModal from "./MoreOptionsModal";
import PostPropertyFieldSection from "./PostPropertyFieldSection";
import PostPropertyRequiredAsterisk from "./PostPropertyRequiredAsterisk";
import { usePostPropertyReadOnly } from "../config/postPropertyReadOnly";
import { postPropertyChipClass } from "../config/postPropertyForm.styles";

type ChipSelectFieldProps = {
  legend: string;
  required?: boolean;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  moreOptions?: string[];
  bare?: boolean;
  legendClassName?: string;
  fullWidthOnMobile?: boolean;
  error?: string;
};

export default function ChipSelectField({
  legend,
  required = false,
  options,
  value,
  onChange,
  moreOptions,
  bare = false,
  legendClassName,
  fullWidthOnMobile = false,
  error,
}: ChipSelectFieldProps) {
  const readOnly = usePostPropertyReadOnly();
  const [isMoreModalOpen, setIsMoreModalOpen] = useState(false);
  const isMoreValueSelected = Boolean(
    moreOptions?.length && value && moreOptions.includes(value),
  );
  const displayOptions =
    isMoreValueSelected && value ? [...options, value] : options;

  const chipClassName = (isSelected: boolean) =>
    `${postPropertyChipClass(isSelected)} min-w-[2.75rem] px-3.5 py-2.5 text-sm sm:min-w-[3rem] sm:px-4${
      fullWidthOnMobile ? " w-full sm:w-auto" : ""
    }`;

  const chipContent = (
    <>
      <div className="flex flex-wrap gap-2.5">
        {displayOptions.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            disabled={readOnly}
            onClick={() => onChange(option)}
            className={chipClassName(value === option)}
          >
            {option}
          </button>
        ))}

        {moreOptions?.length ? (
          <button
            type="button"
            disabled={readOnly}
            onClick={() => setIsMoreModalOpen(true)}
            className={`${chipClassName(false)} border-dashed text-sky-700`}
          >
            + More
          </button>
        ) : null}
      </div>

      {moreOptions?.length ? (
        <MoreOptionsModal
          isOpen={isMoreModalOpen}
          title={legend.replace("*", "").trim()}
          options={moreOptions}
          selectedValue={isMoreValueSelected ? value : ""}
          onClose={() => setIsMoreModalOpen(false)}
          onSubmit={(nextValue) => {
            onChange(nextValue);
            setIsMoreModalOpen(false);
          }}
        />
      ) : null}

      {error ? (
        <p className="mt-2 text-sm text-red-500" role="alert">
          {error}
        </p>
      ) : null}
    </>
  );

  if (bare) {
    return (
      <div>
        <p
          className={
            legendClassName ??
            "mb-3 text-sm font-semibold text-slate-700"
          }
        >
          {legend}
          {required ? <PostPropertyRequiredAsterisk /> : null}
        </p>
        {chipContent}
      </div>
    );
  }

  return (
    <PostPropertyFieldSection title={legend} required={required}>
      {chipContent}
    </PostPropertyFieldSection>
  );
}
