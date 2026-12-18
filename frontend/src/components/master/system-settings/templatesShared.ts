import type { MessageChannel, MessageTemplate, TemplateInput } from "@/services/master/adminMessageTemplates.service";

export type TemplateFormState = {
  templateType: string;
  name: string;
  description: string;
  regarding: string;
  content: string;
};

export type TemplateFormErrors = Partial<Record<keyof TemplateFormState, string>>;

export const TEMPLATE_LIMITS = {
  templateType: 100,
  name: 150,
  description: 1000,
  regarding: 255,
  content: 10000,
} as const;

export const EMPTY_TEMPLATE_FORM: TemplateFormState = {
  templateType: "",
  name: "",
  description: "",
  regarding: "",
  content: "",
};

const TEMPLATE_TYPE_PATTERN = /^[A-Z0-9_]+$/;
const PLACEHOLDER_PATTERN = /\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g;

export function normalizeTemplateType(value: string): string {
  return value.trim().replace(/\s+/g, "_").toUpperCase();
}

export function toFormState(template: MessageTemplate): TemplateFormState {
  return {
    templateType: template.templateType,
    name: template.name,
    description: template.description ?? "",
    regarding: template.regarding ?? "",
    content: template.content,
  };
}

export function buildTemplateInput(channel: MessageChannel, form: TemplateFormState): TemplateInput {
  return {
    channel,
    templateType: normalizeTemplateType(form.templateType),
    name: form.name.trim(),
    description: form.description.trim(),
    regarding: form.regarding.trim(),
    content: form.content.trim(),
  };
}

export function hasTemplateChanges(template: MessageTemplate, form: TemplateFormState): boolean {
  const saved = toFormState(template);
  const next = buildTemplateInput(template.channel, form);

  return (
    next.templateType !== saved.templateType ||
    next.name !== saved.name ||
    next.description !== saved.description ||
    next.regarding !== saved.regarding ||
    next.content !== saved.content
  );
}

export function findUnknownPlaceholders(content: string, allowed: string[]): string[] {
  const used = [...content.matchAll(PLACEHOLDER_PATTERN)].map((match) => match[1]);
  return [...new Set(used)].filter((token) => !allowed.includes(token));
}

// Mirrors the backend rules so most mistakes are caught before the request
export function validateTemplateForm(form: TemplateFormState, allowedPlaceholders: string[]): TemplateFormErrors {
  const errors: TemplateFormErrors = {};
  const templateType = normalizeTemplateType(form.templateType);

  if (!templateType) errors.templateType = "Template type is required";
  else if (!TEMPLATE_TYPE_PATTERN.test(templateType)) errors.templateType = "Use only letters, numbers and underscores";
  else if (templateType.length > TEMPLATE_LIMITS.templateType) errors.templateType = `Template type can be at most ${TEMPLATE_LIMITS.templateType} characters`;

  if (!form.name.trim()) errors.name = "Template name is required";
  else if (form.name.trim().length > TEMPLATE_LIMITS.name) errors.name = `Template name can be at most ${TEMPLATE_LIMITS.name} characters`;

  if (form.description.trim().length > TEMPLATE_LIMITS.description) errors.description = `Description can be at most ${TEMPLATE_LIMITS.description} characters`;
  if (form.regarding.trim().length > TEMPLATE_LIMITS.regarding) errors.regarding = `Regarding can be at most ${TEMPLATE_LIMITS.regarding} characters`;

  const content = form.content.trim();
  if (!content) {
    errors.content = "Content is required";
  } else if (content.length > TEMPLATE_LIMITS.content) {
    errors.content = `Content can be at most ${TEMPLATE_LIMITS.content} characters`;
  } else {
    const unknown = findUnknownPlaceholders(content, allowedPlaceholders);
    if (unknown.length) errors.content = `Unknown placeholder: ${unknown.join(", ")}`;
  }

  return errors;
}

export function formatPlaceholder(token: string): string {
  return `{{${token}}}`;
}
