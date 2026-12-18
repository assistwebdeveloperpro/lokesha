"use client";

import { Eye, Loader2, PencilLine } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/shared/ui/ToastProvider";
import type { MessageTemplate, TemplateInput } from "@/services/master/adminMessageTemplates.service";
import TemplateFormFields from "./TemplateFormFields";
import {
  buildTemplateInput,
  hasTemplateChanges,
  toFormState,
  validateTemplateForm,
  type TemplateFormErrors,
  type TemplateFormState,
} from "./templatesShared";
import type { SaveTemplateResult } from "./useMessageTemplates";

type TemplateEditorProps = {
  template: MessageTemplate;
  placeholders: string[];
  onUpdate: (id: string, input: TemplateInput) => Promise<SaveTemplateResult>;
  onPreview: (template: MessageTemplate, content: string) => Promise<void>;
};

// The parent keys this component by template id, so the form resets when another template is selected
export default function TemplateEditor({ template, placeholders, onUpdate, onPreview }: TemplateEditorProps) {
  const { showToast } = useToast();
  const [form, setForm] = useState<TemplateFormState>(() => toFormState(template));
  const [errors, setErrors] = useState<TemplateFormErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isPreviewing, setIsPreviewing] = useState(false);

  const hasChanges = hasTemplateChanges(template, form);

  const change = (field: keyof TemplateFormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitError("");
  };

  const handleUpdate = async () => {
    const found = validateTemplateForm(form, placeholders);
    if (Object.keys(found).length) {
      setErrors(found);
      return;
    }

    setIsSaving(true);
    const result = await onUpdate(template.id, buildTemplateInput(template.channel, form));
    setIsSaving(false);

    if (result.ok) {
      setForm(toFormState(result.template));
      showToast(`${result.template.name} template is updated.`, "success");
      return;
    }
    setErrors(result.fields ?? {});
    setSubmitError(result.message);
  };

  const handlePreview = async () => {
    if (!form.content.trim()) {
      setErrors((current) => ({ ...current, content: "Content is required" }));
      return;
    }

    setIsPreviewing(true);
    await onPreview(template, form.content.trim());
    setIsPreviewing(false);
  };

  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white shadow-sm" aria-labelledby="template-editor-heading">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-2xl border-b border-slate-200 bg-slate-50 px-4 py-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-700">
            <PencilLine className="h-4 w-4" aria-hidden />
          </span>
          <div className="min-w-0">
            <h2 id="template-editor-heading" className="font-display text-lg font-bold leading-tight text-slate-800">
              Template Editor
            </h2>
            <p className="truncate text-xs font-medium text-slate-500">{template.name}</p>
          </div>
        </div>

        {hasChanges ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden />
            Unsaved changes
          </span>
        ) : null}
      </div>

      <div className="p-4 sm:p-6">
        <TemplateFormFields idPrefix="edit-template" form={form} errors={errors} placeholders={placeholders} disabled={isSaving} onChange={change} />

        {submitError ? (
          <p role="alert" className="mt-4 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700 ring-1 ring-red-200">
            {submitError}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 bg-slate-50/70 px-4 py-4 sm:px-6">
        <button
          type="button"
          disabled={isSaving || isPreviewing}
          onClick={handlePreview}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPreviewing ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
          Preview
        </button>
        <button
          type="button"
          disabled={isSaving || !hasChanges}
          onClick={handleUpdate}
          className="bg-linear-to-r-navy-blue inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl px-6 text-sm font-semibold text-white shadow-md disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
          {isSaving ? "Updating..." : "Update"}
        </button>
      </div>
    </section>
  );
}
