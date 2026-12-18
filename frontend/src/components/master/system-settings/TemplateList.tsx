"use client";

import { Mail } from "lucide-react";
import type { MessageTemplate } from "@/services/master/adminMessageTemplates.service";

type TemplateListProps = {
  templates: MessageTemplate[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export default function TemplateList({ templates, selectedId, onSelect }: TemplateListProps) {
  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white shadow-sm" aria-labelledby="email-templates-heading">
      <h2 id="email-templates-heading" className="font-display rounded-t-2xl border-b border-slate-200 bg-slate-50 px-4 py-4 text-lg font-bold text-slate-800 sm:px-5">
        Email Templates
      </h2>

      <ul className="space-y-2 p-4 sm:py-5 px-3">
        {templates.map((template) => {
          const isSelected = template.id === selectedId;

          return (
            <li key={template.id}>
              <button
                type="button"
                aria-current={isSelected}
                onClick={() => onSelect(template.id)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition ${
                  isSelected ? "border-sky-500 bg-sky-50" : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${isSelected ? "bg-sky-100 text-sky-700" : "bg-slate-100 text-slate-500"}`}>
                  <Mail className="h-4 w-4" aria-hidden />
                </span>
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="block truncate text-xs font-semibold uppercase tracking-wide text-slate-500">{template.code}</span>
                  <span className="block truncate text-sm font-semibold text-slate-800">{template.name}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
