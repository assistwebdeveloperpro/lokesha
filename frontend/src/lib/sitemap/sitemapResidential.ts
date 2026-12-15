import type { SitemapResidentialRow } from "@/services/landing/sitemap.service";
import { buildSearchHref, toDisplayName } from "./sitemapData";
import type { SitemapLink } from "./sitemapLinks";
import { SITEMAP_SEGMENTS, type SitemapSegment } from "./sitemapSegments";

export type SitemapBedroomGroup = {
  bedrooms: number;
  links: SitemapLink[];
};

export type ResidentialBlock = {
  key: string;
  title: string;
  noun: string;
  segmentKey: string;
  subType: string;
  constructionStatus?: string;
  withBedrooms: boolean;
};

export type ResidentialBlockLinks = {
  cityLink: SitemapLink;
  bedroomGroups: SitemapBedroomGroup[];
  localityLinks: SitemapLink[];
};

export const RESIDENTIAL_BLOCKS: readonly ResidentialBlock[] = [
  {
    key: "flat-for-sale",
    title: "Flat for Sale",
    noun: "Flats for Sale",
    segmentKey: "residential-sale",
    subType: "flat-apartment",
    withBedrooms: true,
  },
  {
    key: "bungalow-for-sale",
    title: "Bungalow for Sale",
    noun: "Bungalow for Sale",
    segmentKey: "residential-sale",
    subType: "bungalow-villa",
    withBedrooms: true,
  },
  {
    key: "ready-to-move-flats",
    title: "Ready to move Flats",
    noun: "Ready to move flats",
    segmentKey: "residential-sale",
    subType: "flat-apartment",
    constructionStatus: "ready-to-move",
    withBedrooms: false,
  },
  {
    key: "flat-for-rent",
    title: "Flat for Rent",
    noun: "Flats for Rent",
    segmentKey: "residential-rent",
    subType: "flat-apartment",
    withBedrooms: true,
  },
  {
    key: "bungalow-for-rent",
    title: "Bungalow for Rent",
    noun: "Bungalow for Rent",
    segmentKey: "residential-rent",
    subType: "bungalow-villa",
    withBedrooms: true,
  },
];

const findBlockSegment = (block: ResidentialBlock) =>
  SITEMAP_SEGMENTS.find(
    (segment) => segment.key === block.segmentKey,
  ) as SitemapSegment;

const matchesBlock = (block: ResidentialBlock, row: SitemapResidentialRow) =>
  row.subType === block.subType &&
  findBlockSegment(block).listingType === row.listingType &&
  (!block.constructionStatus ||
    row.constructionStatus === block.constructionStatus);

const byLabel = (a: SitemapLink, b: SitemapLink) =>
  a.label.localeCompare(b.label);

const sum = (links: SitemapLink[]) =>
  links.reduce((total, link) => total + (link.count ?? 0), 0);

function buildBlockLinks(
  block: ResidentialBlock,
  rows: SitemapResidentialRow[],
  cityName: string,
): ResidentialBlockLinks | null {
  const segment = findBlockSegment(block);
  const base = {
    propertyType: block.subType,
    constructionStatus: block.constructionStatus,
  };
  const localities = new Map<string, SitemapLink>();
  const bedrooms = new Map<number, Map<string, SitemapLink>>();

  for (const row of rows.filter((item) => matchesBlock(block, item))) {
    const place = toDisplayName(row.locality);
    const existing = localities.get(place);
    localities.set(place, {
      label: `${block.noun} in ${place}`,
      href:
        existing?.href ??
        buildSearchHref(segment, cityName, { ...base, locality: place }),
      count: (existing?.count ?? 0) + row.propertyCount,
    });

    if (!block.withBedrooms || row.bedrooms === null) continue;

    const byLocality = bedrooms.get(row.bedrooms) ?? new Map();
    const current = byLocality.get(place);
    byLocality.set(place, {
      label: `${row.bedrooms} BHK ${block.noun} in ${place}`,
      href:
        current?.href ??
        buildSearchHref(segment, cityName, {
          ...base,
          locality: place,
          bedrooms: row.bedrooms,
        }),
      count: (current?.count ?? 0) + row.propertyCount,
    });
    bedrooms.set(row.bedrooms, byLocality);
  }

  if (localities.size === 0) return null;

  const localityLinks = [...localities.values()].sort(byLabel);
  const bedroomGroups = [...bedrooms]
    .sort(([a], [b]) => a - b)
    .map(([count, byLocality]) => ({
      bedrooms: count,
      links: [...byLocality.values()].sort(byLabel),
    }));

  return {
    cityLink: {
      label: `${block.noun} in ${cityName}`,
      href: buildSearchHref(segment, cityName, base),
      count: sum(localityLinks),
    },
    bedroomGroups,
    localityLinks,
  };
}

// Blocks that have at least one listing, keyed by block key
export function buildResidentialBlocks(
  rows: SitemapResidentialRow[],
  cityName: string,
): Record<string, ResidentialBlockLinks> {
  const blocks: Record<string, ResidentialBlockLinks> = {};

  for (const block of RESIDENTIAL_BLOCKS) {
    const links = buildBlockLinks(block, rows, cityName);
    if (links) blocks[block.key] = links;
  }

  return blocks;
}

// "2 BHK Flats for Sale in Ahmedabad" for each BHK the city has
export const buildCityBedroomLinks = (
  block: ResidentialBlock,
  cityName: string,
  links: ResidentialBlockLinks,
): SitemapLink[] =>
  links.bedroomGroups.map(({ bedrooms, links: group }) => ({
    label: `${bedrooms} BHK ${block.noun} in ${cityName}`,
    href: buildSearchHref(findBlockSegment(block), cityName, {
      propertyType: block.subType,
      constructionStatus: block.constructionStatus,
      bedrooms,
    }),
    count: sum(group),
  }));
