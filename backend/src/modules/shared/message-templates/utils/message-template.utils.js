const { CHANNEL_CODE_PREFIX, PLACEHOLDER_SAMPLE_VALUES } = require("../constants/message-templates.constants");

const PLACEHOLDER_PATTERN = /\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g;

function extractPlaceholders(content) {
  return [...new Set([...content.matchAll(PLACEHOLDER_PATTERN)].map((match) => match[1]))];
}

function findUnknownPlaceholders(content, allowed) {
  return extractPlaceholders(content).filter((token) => !allowed.includes(token));
}

// Unknown tokens are left as written so a typo stays visible in the preview
function renderTemplate(content, values = PLACEHOLDER_SAMPLE_VALUES) {
  return content.replace(PLACEHOLDER_PATTERN, (match, token) => values[token] ?? match);
}

const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}

function renderTemplateHtml(content, values = PLACEHOLDER_SAMPLE_VALUES, formatters = {}) {
  const html = content
    .split(PLACEHOLDER_PATTERN)
    .map((part, index) => {
      if (index % 2 === 0) return escapeHtml(part);
      if (values[part] === undefined) return escapeHtml(`{{${part}}}`);
      const escaped = escapeHtml(values[part]);
      return formatters[part] ? formatters[part](escaped) : escaped;
    })
    .join("");

  return html.replace(/\r?\n/g, "<br>");
}

function normalizeTemplateType(value) {
  return String(value ?? "")
    .trim()
    .replace(/\s+/g, "_")
    .toUpperCase();
}

function buildTemplateCode(channel, sequence, templateType) {
  return `${CHANNEL_CODE_PREFIX[channel]}_${String(sequence).padStart(2, "0")}_${templateType}`;
}

module.exports = {
  extractPlaceholders,
  findUnknownPlaceholders,
  renderTemplate,
  renderTemplateHtml,
  escapeHtml,
  normalizeTemplateType,
  buildTemplateCode,
};
