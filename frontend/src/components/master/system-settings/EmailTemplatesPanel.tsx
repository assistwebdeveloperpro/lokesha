"use client";

import { Mail, Plus } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/shared/ui/ToastProvider";
import type { MessageTemplate } from "@/services/master/adminMessageTemplates.service";
import AddTemplateModal from "./AddTemplateModal";
import { TemplatesPanelSkeleton } from "./StandardTemplatesSkeleton";
import TemplateEditor from "./TemplateEditor";
import TemplateList from "./TemplateList";
import TemplatePreviewModal from "./TemplatePreviewModal";
import { useMessageTemplates } from "./useMessageTemplates";

const CHANNEL = "email";

type PreviewState = { title: string; html: string; text: string } | null;

export default function EmailTemplatesPanel() {
  const { showToast } = useToast();
  const { templates, placeholders, selectedTemplate, isLoading, error, reload, select, create, update, preview } = useMessageTemplates(CHANNEL);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [previewState, setPreviewState] = useState<PreviewState>(null);

  const handlePreview = async (template: MessageTemplate, content: string) => {
    const result = await preview(content);
    if (result.ok) setPreviewState({ title: template.name, html: result.html, text: result.preview });
    else showToast(result.message, "error");
  };

  if (isLoading) return <TemplatesPanelSkeleton />;

  if (error) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-slate-200/90 bg-white px-6 py-14 text-center shadow-sm">
        <p className="text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
        <button
          type="button"
          onClick={reload}
          className="bg-linear-to-r-navy-blue mt-5 min-h-10 cursor-pointer rounded-xl px-6 text-sm font-semibold text-white shadow-md"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setIsAddOpen(true)}
          className="bg-linear-to-r-navy-blue inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-white shadow-md sm:min-h-10 sm:gap-2 sm:rounded-xl sm:px-5 sm:text-sm"
        >
          <Plus className="h-4 w-4" aria-hidden />
          Add new template
        </button>
      </div>

      {selectedTemplate ? (
        <div className="grid items-start gap-4 xl:grid-cols-[30%_minmax(0,1fr)]">
          <TemplateList templates={templates} selectedId={selectedTemplate.id} onSelect={select} />
          <TemplateEditor key={selectedTemplate.id} template={selectedTemplate} placeholders={placeholders} onUpdate={update} onPreview={handlePreview} />
        </div>
      ) : (
        <div className="flex flex-col items-center rounded-2xl border border-slate-200/90 bg-white px-6 py-14 text-center shadow-sm">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
            <Mail className="h-5 w-5" aria-hidden />
          </span>
          <p className="mt-4 text-sm font-semibold text-slate-800">No email templates yet</p>
          <p className="mt-1 text-sm text-slate-500">Create your first template to start sending standard emails.</p>
        </div>
      )}

      {isAddOpen ? (
        <AddTemplateModal
          channel={CHANNEL}
          placeholders={placeholders}
          onCreate={create}
          onClose={() => setIsAddOpen(false)}
          onCreated={(message) => {
            setIsAddOpen(false);
            showToast(message, "success");
          }}
        />
      ) : null}

      {previewState ? <TemplatePreviewModal title={previewState.title} html={previewState.html} text={previewState.text} onClose={() => setPreviewState(null)} /> : null}
    </div>
  );
}
