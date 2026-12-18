"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  createMessageTemplate,
  fetchMessageTemplates,
  fetchTemplatePlaceholders,
  previewMessageTemplate,
  updateMessageTemplate,
  type MessageChannel,
  type MessageTemplate,
  type TemplateInput,
  type TemplatePreview,
} from "@/services/master/adminMessageTemplates.service";
import { clearAdminSession, getAdminToken } from "@/services/adminSession";
import { ApiError } from "@/services/apiClient";
import type { TemplateFormErrors } from "./templatesShared";

const LOGIN_PATH = "/backend/login";
const LOAD_ERROR = "We could not load the templates. Please try again.";
const SAVE_ERROR = "We could not save the template. Please try again.";
const PREVIEW_ERROR = "We could not generate the preview. Please try again.";

export type SaveTemplateResult =
  | { ok: true; message: string; template: MessageTemplate }
  | { ok: false; message: string; fields?: TemplateFormErrors };

export type PreviewTemplateResult = ({ ok: true } & TemplatePreview) | { ok: false; message: string };

export function useMessageTemplates(channel: MessageChannel) {
  const router = useRouter();
  const [templates, setTemplates] = useState<MessageTemplate[]>([]);
  const [placeholders, setPlaceholders] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadToken, setReloadToken] = useState(0);

  const expireSession = useCallback(() => {
    clearAdminSession();
    router.push(LOGIN_PATH);
  }, [router]);

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      router.push(LOGIN_PATH);
      return;
    }

    let cancelled = false;
    Promise.all([fetchMessageTemplates(channel, token), fetchTemplatePlaceholders(channel, token)])
      .then(([templatesResponse, placeholdersResponse]) => {
        if (cancelled) return;
        setTemplates(templatesResponse.templates);
        setPlaceholders(placeholdersResponse.placeholders);
        setSelectedId((current) => current ?? templatesResponse.templates[0]?.id ?? null);
        setError("");
      })
      .catch((failure: unknown) => {
        if (cancelled) return;
        if (failure instanceof ApiError && failure.status === 401) {
          expireSession();
          return;
        }
        setError(LOAD_ERROR);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [channel, reloadToken, expireSession, router]);

  const reload = () => {
    setIsLoading(true);
    setReloadToken((current) => current + 1);
  };

  const toFailure = (failure: unknown, fallback: string) => {
    if (failure instanceof ApiError && failure.status === 401) {
      expireSession();
      return { ok: false as const, message: failure.message };
    }
    if (failure instanceof ApiError) {
      return { ok: false as const, message: failure.message, fields: failure.fields as TemplateFormErrors | undefined };
    }
    return { ok: false as const, message: fallback };
  };

  const create = async (input: TemplateInput): Promise<SaveTemplateResult> => {
    const token = getAdminToken();
    if (!token) {
      router.push(LOGIN_PATH);
      return { ok: false, message: SAVE_ERROR };
    }

    try {
      const { message, template } = await createMessageTemplate(input, token);
      setTemplates((current) => [...current, template]);
      setSelectedId(template.id);
      return { ok: true, message, template };
    } catch (failure: unknown) {
      return toFailure(failure, SAVE_ERROR);
    }
  };

  const update = async (id: string, input: TemplateInput): Promise<SaveTemplateResult> => {
    const token = getAdminToken();
    if (!token) {
      router.push(LOGIN_PATH);
      return { ok: false, message: SAVE_ERROR };
    }

    try {
      const { message, template } = await updateMessageTemplate(id, input, token);
      setTemplates((current) => current.map((item) => (item.id === template.id ? template : item)));
      return { ok: true, message, template };
    } catch (failure: unknown) {
      return toFailure(failure, SAVE_ERROR);
    }
  };

  const preview = async (content: string): Promise<PreviewTemplateResult> => {
    const token = getAdminToken();
    if (!token) {
      router.push(LOGIN_PATH);
      return { ok: false, message: PREVIEW_ERROR };
    }

    try {
      const response = await previewMessageTemplate({ channel, content }, token);
      return { ok: true, preview: response.preview, html: response.html };
    } catch (failure: unknown) {
      const result = toFailure(failure, PREVIEW_ERROR);
      return { ok: false, message: result.message };
    }
  };

  const selectedTemplate = templates.find((template) => template.id === selectedId) ?? null;

  return {
    templates,
    placeholders,
    selectedTemplate,
    isLoading,
    error,
    reload,
    select: setSelectedId,
    create,
    update,
    preview,
  };
}
