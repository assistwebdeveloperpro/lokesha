"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";
import type { MessageChannel } from "@/services/master/adminMessageTemplates.service";
import TemplateFormFields from "./TemplateFormFields";
import TemplateModalFrame from "./TemplateModalFrame";
import {
  buildTemplateInput,
  EMPTY_TEMPLATE_FORM,
  validateTemplateForm,
  type TemplateFormErrors,
  type TemplateFormState,
} from "./templatesShared";
import type { SaveTemplateResult } from "./useMessageTemplates";

type AddTemplateModalProps = {
  channel: MessageChannel;
  placeholders: string[];
  onCreate: (input: ReturnType<typeof buildTemplateInput>) => Promise<SaveTemplateResult>;
  onClose: () => void;
  onCreated: (message: string) => void;
};

export default function AddTemplateModal({ channel, placeholders, onCreate, onClose, onCreated }: AddTemplateModalProps) {
  const [form, setForm] = useState<TemplateFormState>(EMPTY_TEMPLATE_FORM);
  const [errors, setErrors] = useState<TemplateFormErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const change = (field: keyof TemplateFormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitError("");
  };

  const handleSubmit = async () => {
    const found = validateTemplateForm(form, placeholders);
    if (Object.keys(found).length) {
      setErrors(found);
      return;
    }

    setIsSubmitting(true);
    const result = await onCreate(buildTemplateInput(channel, form));
    setIsSubmitting(false);

    if (result.ok) {
      onCreated(result.message);
      return;
    }
    setErrors(result.fields ?? {});
    setSubmitError(result.message);
  };

  return (
    <TemplateModalFrame
      title="Add New Template"
      titleId="add-template-heading"
      isBusy={isSubmitting}
      onClose={onClose}
      footer={
        <>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="min-h-11 cursor-pointer rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleSubmit}
            className="bg-linear-to-r-navy-blue inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl px-6 text-sm font-semibold text-white shadow-md disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
            {isSubmitting ? "Creating..." : "Create"}
          </button>
        </>
      }
    >
      <TemplateFormFields compact idPrefix="add-template" form={form} errors={errors} placeholders={placeholders} disabled={isSubmitting} onChange={change} />
      {submitError ? (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700 ring-1 ring-red-200">
          {submitError}
        </p>
      ) : null}
    </TemplateModalFrame>
  );
}
