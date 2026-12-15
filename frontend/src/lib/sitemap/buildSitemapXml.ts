import { buildSiteUrl } from "@/lib/siteUrl";

export type SitemapUrlEntry = {
  path: string;
  lastModified?: string;
  changeFrequency?: "daily" | "weekly" | "monthly";
  priority?: number;
};

export type SitemapIndexEntry = {
  path: string;
  lastModified?: string;
};

// Protocol limits: 50,000 urls and 50 MB per file
export const MAX_URLS_PER_SITEMAP = 50_000;

const XML_HEADER = '<?xml version="1.0" encoding="UTF-8"?>';
const URLSET_NAMESPACE = "http://www.sitemaps.org/schemas/sitemap/0.9";

const XML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

const escapeXml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => XML_ESCAPES[char]);

const tag = (name: string, value: string | number | undefined) =>
  value === undefined ? "" : `<${name}>${escapeXml(String(value))}</${name}>`;

export function buildUrlSetXml(entries: SitemapUrlEntry[]): string {
  const urls = entries
    .slice(0, MAX_URLS_PER_SITEMAP)
    .map(
      ({ path, lastModified, changeFrequency, priority }) =>
        `<url>${tag("loc", buildSiteUrl(path))}${tag("lastmod", lastModified)}${tag("changefreq", changeFrequency)}${tag("priority", priority?.toFixed(1))}</url>`,
    )
    .join("");

  return `${XML_HEADER}<urlset xmlns="${URLSET_NAMESPACE}">${urls}</urlset>`;
}

export function buildSitemapIndexXml(entries: SitemapIndexEntry[]): string {
  const sitemaps = entries
    .map(
      ({ path, lastModified }) =>
        `<sitemap>${tag("loc", buildSiteUrl(path))}${tag("lastmod", lastModified)}</sitemap>`,
    )
    .join("");

  return `${XML_HEADER}<sitemapindex xmlns="${URLSET_NAMESPACE}">${sitemaps}</sitemapindex>`;
}

export function xmlResponse(body: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      // Crawlers re-read often; the edge may serve a stale copy while it refreshes
      "Cache-Control": "public, s-maxage=900, stale-while-revalidate=86400",
    },
  });
}
