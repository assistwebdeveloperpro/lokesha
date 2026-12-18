"use client";

import { useState } from "react";
import TemplateModalFrame from "./TemplateModalFrame";

type TemplatePreviewModalProps = {
  title: string;
  html: string;
  text: string;
  onClose: () => void;
};

type PreviewView = "email" | "text";

const VIEWS: { value: PreviewView; label: string }[] = [
  { value: "email", label: "Email" },
  { value: "text", label: "Plain text" },
];

const VIEW_HINTS: Record<PreviewView, string> = {
  email: "Shown as the email will look, with sample values for the placeholders",
  text: "The version shown by email apps that do not display styled emails",
};

export default function TemplatePreviewModal({ title, html, text, onClose }: TemplatePreviewModalProps) {
  const [view, setView] = useState<PreviewView>("email");

  return (
    <TemplateModalFrame
      title="Template preview"
      titleId="template-preview-heading"
      size="lg"
      onClose={onClose}
      footer={
        <button
          type="button"
          onClick={onClose}
          className="bg-linear-to-r-navy-blue min-h-11 cursor-pointer rounded-xl px-6 text-sm font-semibold text-white shadow-md"
        >
          Close
        </button>
      }
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-800">{title}</p>
          <p className="mt-0.5 text-xs text-slate-500">{VIEW_HINTS[view]}</p>
        </div>
        <div role="group" aria-label="Preview format" className="flex gap-1 rounded-lg bg-slate-100 p-1">
          {VIEWS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={view === value}
              onClick={() => setView(value)}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                view === value ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {view === "email" ? (
        <iframe
          title={`Preview of ${title}`}
          sandbox=""
          srcDoc={html}
          className="mt-4 h-112 w-full rounded-xl border border-slate-200 bg-slate-100"
        />
      ) : (
        <div className="mt-4 h-112 overflow-y-auto whitespace-pre-wrap wrap-break-word rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 font-mono text-sm text-slate-800">
          {text}
        </div>
      )}
    </TemplateModalFrame>
  );
}
