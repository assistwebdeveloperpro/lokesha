"use client";

import { X } from "lucide-react";
import { useEffect, type ReactNode } from "react";

type TemplateModalFrameProps = {
  title: string;
  titleId: string;
  size?: "md" | "lg";
  isBusy?: boolean;
  onClose: () => void;
  footer: ReactNode;
  children: ReactNode;
};

const SIZE_CLASSES = { md: "max-w-lg", lg: "max-w-lg" };

export default function TemplateModalFrame({ title, titleId, size = "lg", isBusy = false, onClose, footer, children }: TemplateModalFrameProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !isBusy) onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isBusy, onClose]);

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-4">
      <button type="button" aria-label="Close dialog" disabled={isBusy} onClick={onClose} className="absolute inset-0 cursor-pointer bg-slate-900/50" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ${SIZE_CLASSES[size]}`}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-6">
          <h2 id={titleId} className="font-display text-lg font-bold text-slate-900">
            {title}
          </h2>
          <button
            type="button"
            aria-label="Close"
            disabled={isBusy}
            onClick={onClose}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 disabled:cursor-not-allowed"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">{children}</div>

        <div className="flex justify-end gap-3 border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-6">{footer}</div>
      </div>
    </div>
  );
}
