import { buildShortPath } from "@/lib/property-share/propertyShare";
import type {
  SitemapProjectRow,
  SitemapPropertyRow,
} from "@/services/landing/sitemap.service";
import { buildSearchHref, toDisplayName } from "./sitemapData";
import { findSegment } from "./sitemapSegments";

export type SitemapLink = {
  label: string;
  href: string;
  count?: number;
};

export const SITEMAP_SECTION_KEYS = {
  projects: "projects",
  developers: "developers",
  properties: "properties",
} as const;

const byLabel = (a: SitemapLink, b: SitemapLink) =>
  a.label.localeCompare(b.label);

const placeLabel = (name: string, locality: string | null) =>
  locality ? `${name} in ${toDisplayName(locality)}` : name;

// One link per project to its search results, A to Z
export function buildProjectLinks(
  rows: SitemapProjectRow[],
  cityName: string,
): SitemapLink[] {
  const links = new Map<string, SitemapLink>();

  for (const row of rows) {
    const segment = findSegment(row.propertyType, row.listingType);
    if (!segment) continue;

    const name = toDisplayName(row.project);
    const existing = links.get(name);
    links.set(name, {
      label: existing?.label ?? placeLabel(name, row.locality),
      href:
        existing?.href ??
        buildSearchHref(segment, cityName, { project: row.project }),
      count: (existing?.count ?? 0) + row.propertyCount,
    });
  }

  return [...links.values()].sort(byLabel);
}

// One link per developer to the search results of their projects, A to Z
export function buildDeveloperLinks(
  rows: SitemapProjectRow[],
  cityName: string,
): SitemapLink[] {
  const links = new Map<string, SitemapLink>();

  for (const row of rows) {
    const segment = findSegment(row.propertyType, row.listingType);
    if (!segment || !row.developer?.trim()) continue;

    const name = toDisplayName(row.developer);
    const existing = links.get(name);
    links.set(name, {
      label: name,
      href:
        existing?.href ??
        buildSearchHref(segment, cityName, { builder: row.developer }),
      count: (existing?.count ?? 0) + row.propertyCount,
    });
  }

  return [...links.values()].sort(byLabel);
}

const listingWord = (listingType: string) =>
  listingType === "sale" ? "Sale" : "Rent";

// "2 BHK Flat / Apartment for Sale in Bopal, Ahmedabad"
export const buildPropertyLabel = (row: SitemapPropertyRow) =>
  [
    row.bedrooms ? `${row.bedrooms} BHK` : null,
    row.subType,
    `for ${listingWord(row.listingType)} in`,
    [toDisplayName(row.locality), row.city].filter(Boolean).join(", "),
  ]
    .filter(Boolean)
    .join(" ");

export const buildPropertyLinks = (rows: SitemapPropertyRow[]): SitemapLink[] =>
  rows.map((row) => ({
    label: buildPropertyLabel(row),
    href: buildShortPath(row.shortCode),
  }));
