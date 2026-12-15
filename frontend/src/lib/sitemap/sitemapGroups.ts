import { RESIDENTIAL_BLOCKS } from "./sitemapResidential";
import { SITEMAP_SEGMENTS, type SitemapSegment } from "./sitemapSegments";

export type SitemapDeal = "buy" | "rent";

export const SITEMAP_DEALS: readonly { key: SitemapDeal; label: string }[] = [
  { key: "buy", label: "Buy" },
  { key: "rent", label: "Rent" },
];

export const SITEMAP_GROUPS = [
  { key: "residential", title: "Residential" },
  { key: "commercial", title: "Commercial" },
  { key: "plot-land", title: "Plots & Land" },
  { key: "pg-co-living", title: "PG & Co-Living" },
] as const;

type SectionPlacement = {
  group: string;
  deal: SitemapDeal;
};

const toPlacement = (segment: SitemapSegment): SectionPlacement => ({
  group: segment.category,
  deal: segment.listingType === "sale" ? "buy" : "rent",
});

const placements = new Map<string, SectionPlacement>([
  ...SITEMAP_SEGMENTS.map((segment) => [segment.key, toPlacement(segment)] as const),
  ...RESIDENTIAL_BLOCKS.flatMap((block) => {
    const segment = SITEMAP_SEGMENTS.find((item) => item.key === block.segmentKey);
    return segment ? [[block.key, toPlacement(segment)] as const] : [];
  }),
]);

// Group and deal a section belongs to; undefined for projects, developers and properties
export const findSectionPlacement = (sectionKey: string) =>
  placements.get(sectionKey);

export const isSitemapDeal = (value?: string): value is SitemapDeal =>
  value === "buy" || value === "rent";
