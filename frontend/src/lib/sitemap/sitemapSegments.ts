import {
  LANDING_CATEGORY_SLUGS,
  type LandingCategory,
  type LandingTransaction,
} from "@/lib/property-search-url/landingUrl.config";
import type { TransactionSlug } from "@/lib/property-search-url/searchUrl.types";

export type SitemapListingType = "sale" | "rent-lease";

export type SitemapSegment = {
  key: string;
  label: string;
  shortLabel: string;
  propertyTypes: readonly string[];
  listingType: SitemapListingType;
  category: LandingCategory;
  landingTransaction: LandingTransaction;
  searchTransaction: TransactionSlug;
};

export const SITEMAP_SEGMENTS: readonly SitemapSegment[] = [
  {
    key: "residential-sale",
    label: "Residential Property for Sale",
    shortLabel: "Buy",
    propertyTypes: ["residential"],
    listingType: "sale",
    category: "residential",
    landingTransaction: "buy",
    searchTransaction: "property-for-sale",
  },
  {
    key: "residential-rent",
    label: "Residential Property for Rent",
    shortLabel: "Rent",
    propertyTypes: ["residential"],
    listingType: "rent-lease",
    category: "residential",
    landingTransaction: "rent",
    searchTransaction: "property-for-rent",
  },
  {
    key: "commercial-sale",
    label: "Commercial Property for Sale",
    shortLabel: "Commercial Sale",
    propertyTypes: ["commercial"],
    listingType: "sale",
    category: "commercial",
    landingTransaction: "buy",
    searchTransaction: "property-for-sale",
  },
  {
    key: "commercial-lease",
    label: "Commercial Property for Lease",
    shortLabel: "Commercial Lease",
    propertyTypes: ["commercial"],
    listingType: "rent-lease",
    category: "commercial",
    landingTransaction: "lease",
    searchTransaction: "property-for-lease",
  },
  {
    key: "pg-rent",
    label: "PG & Hostels for Rent",
    shortLabel: "PG & Hostels",
    propertyTypes: ["pg"],
    listingType: "rent-lease",
    category: "pg-co-living",
    landingTransaction: "rent",
    searchTransaction: "property-for-rent",
  },
  {
    key: "plot-land-sale",
    label: "Plots & Land for Sale",
    shortLabel: "Plots & Land Sale",
    propertyTypes: ["plot", "land"],
    listingType: "sale",
    category: "plot-land",
    landingTransaction: "buy",
    searchTransaction: "property-for-sale",
  },
  {
    key: "plot-land-rent",
    label: "Plots & Land for Rent",
    shortLabel: "Plots & Land Rent",
    propertyTypes: ["plot", "land"],
    listingType: "rent-lease",
    category: "plot-land",
    landingTransaction: "rent",
    searchTransaction: "property-for-rent",
  },
];

export const getSegmentCategorySlug = (segment: SitemapSegment) =>
  LANDING_CATEGORY_SLUGS[segment.category];

export function findSegment(
  propertyType: string,
  listingType: string,
): SitemapSegment | undefined {
  return SITEMAP_SEGMENTS.find(
    (segment) =>
      segment.listingType === listingType &&
      segment.propertyTypes.includes(propertyType),
  );
}
