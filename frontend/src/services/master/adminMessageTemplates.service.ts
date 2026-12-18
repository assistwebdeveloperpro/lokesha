import { apiFetch } from "../apiClient";

export type MessageChannel = "email" | "whatsapp" | "sms";

export type MessageChannels = Record<MessageChannel, boolean>;

export type DeliverySettings = MessageChannels & { updatedAt: string | null };

export type UpdateDeliverySettingsInput = Partial<Pick<MessageChannels, "email" | "whatsapp">>;

export type MessageTemplate = {
  id: string;
  channel: MessageChannel;
  templateType: string;
  name: string;
  description: string | null;
  regarding: string | null;
  content: string;
  code: string;
  updatedAt: string;
};

export type TemplateInput = {
  channel: MessageChannel;
  templateType: string;
  name: string;
  description: string;
  regarding: string;
  content: string;
};

export type TemplatePreview = {
  preview: string;
  html: string;
};

const BASE_PATH = "/master/system-settings";
const DELIVERY_PATH = `${BASE_PATH}/delivery`;
const TEMPLATES_PATH = `${BASE_PATH}/templates`;

const authHeaders = (token: string) => ({ Authorization: `Bearer ${token}` });

export const fetchDeliverySettings = (token: string) =>
  apiFetch<DeliverySettings>(DELIVERY_PATH, { method: "GET", headers: authHeaders(token) });

export const updateDeliverySettings = (input: UpdateDeliverySettingsInput, token: string) =>
  apiFetch<{ message: string; settings: DeliverySettings }>(DELIVERY_PATH, {
    method: "PATCH",
    body: input,
    headers: authHeaders(token),
  });

export const fetchMessageTemplates = (channel: MessageChannel, token: string) =>
  apiFetch<{ templates: MessageTemplate[] }>(`${TEMPLATES_PATH}?channel=${channel}`, {
    method: "GET",
    headers: authHeaders(token),
  });

export const fetchTemplatePlaceholders = (channel: MessageChannel, token: string) =>
  apiFetch<{ channel: MessageChannel; placeholders: string[] }>(`${TEMPLATES_PATH}/placeholders?channel=${channel}`, {
    method: "GET",
    headers: authHeaders(token),
  });

export const createMessageTemplate = (input: TemplateInput, token: string) =>
  apiFetch<{ message: string; template: MessageTemplate }>(TEMPLATES_PATH, {
    method: "POST",
    body: input,
    headers: authHeaders(token),
  });

export const updateMessageTemplate = (id: string, input: TemplateInput, token: string) =>
  apiFetch<{ message: string; template: MessageTemplate }>(`${TEMPLATES_PATH}/${id}`, {
    method: "PATCH",
    body: input,
    headers: authHeaders(token),
  });

export const previewMessageTemplate = (input: Pick<TemplateInput, "channel" | "content">, token: string) =>
  apiFetch<TemplatePreview>(`${TEMPLATES_PATH}/preview`, {
    method: "POST",
    body: input,
    headers: authHeaders(token),
  });
