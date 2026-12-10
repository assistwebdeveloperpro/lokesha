"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useIsClient } from "@/hooks/useIsClient";
import { CUSTOM_UNIT_TYPE_MAX_LENGTH } from "../postPropertyProjectDetails";

type AddCustomUnitTypeModalProps = {
  isOpen: boolean;
  existingNames: string[];
  onSubmit: (name: string) => void;
  onClose: () => void;
};

const inputClassName =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 shadow-sm outline-none transition-all placeholder:font-normal placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20";

export default function AddCustomUnitTypeModal({
  isOpen,
  existingNames,
  onSubmit,
  onClose,
}: AddCustomUnitTypeModalProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const inputId = useId();
  const headingId = `${inputId}-heading`;
  const inputRef = useRef<HTMLInputElement>(null);
  const mounted = useIsClient();

  useEffect(() => {
    if (!isOpen) return;

    setName("");
    setError("");

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !mounted) return null;

  const handleSubmit = () => {
    const value = name.trim().replace(/\s+/g, " ");

    if (!value) {
      setError("Enter a unit type name");
      return;
    }
    if (existingNames.some((item) => item.toLowerCase() === value.toLowerCase())) {
      setError("This unit type already exists");
      return;
    }
    onSubmit(value);
  };

  return createPortal(
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
        <button
          type="button"
          aria-label="Close Add Custom Unit Type modal"
          className="fixed inset-0 cursor-pointer bg-[#fafcff]/20"
          onClick={onClose}
        />

        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={headingId}
          className="relative z-10 flex w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_8px_40px_-12px_rgba(15,23,42,0.18),0_2px_8px_rgba(15,23,42,0.06)] ring-1 ring-slate-100/80"
        >
          <div className="relative shrink-0 border-b border-slate-100 px-5 pb-4 pt-5 sm:px-6 sm:pt-6">
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="absolute right-3 top-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-400 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-600 sm:right-4 sm:top-4"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>

            <div className="flex items-start gap-3 pr-10">
              <span className="mt-1 h-5 w-1 shrink-0 rounded-full bg-sky-500" aria-hidden />
              <div className="min-w-0">
                <h2
                  id={headingId}
                  className="font-display text-lg font-bold tracking-tight text-slate-800"
                >
                  Add Custom Unit Type
                </h2>
                <p className="mt-1 text-sm font-medium text-slate-500">
                  Enter a name and submit to add it
                </p>
              </div>
            </div>
          </div>

          <div className="px-5 py-5 sm:px-6">
            <input
              ref={inputRef}
              id={inputId}
              type="text"
              aria-label="Unit type name"
              value={name}
              maxLength={CUSTOM_UNIT_TYPE_MAX_LENGTH}
              placeholder="e.g. 4 BHK Flat, Powder Room, Home Office"
              onChange={(event) => {
                setName(event.target.value);
                setError("");
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  handleSubmit();
                }
              }}
              className={inputClassName}
            />
            {error ? (
              <p className="mt-1.5 text-sm text-red-600" role="alert">
                {error}
              </p>
            ) : null}
          </div>

          <div className="shrink-0 border-t border-slate-100 bg-slate-50/60 px-5 py-4 sm:px-6">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!name.trim()}
              className="bg-linear-to-r-navy-blue inline-flex w-full cursor-pointer items-center justify-center rounded-xl px-6 py-3 text-sm font-bold text-white shadow-lg shadow-slate-900/20 transition hover:shadow-slate-900/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
