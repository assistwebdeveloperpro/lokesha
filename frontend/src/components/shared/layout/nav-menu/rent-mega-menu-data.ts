import { ALL_INDIA_LABEL } from "@/components/shared/layout/city-selector/citySelector.shared";
import { buildTopLocalitiesHref } from "@/components/landing/home/top-localities/topLocalitiesUrl";
import { buildSearchUrl } from "@/lib/property-search-url/buildSearchUrl";
import { normalizeSearchCriteria } from "@/lib/property-search-url/normalizeSearchCriteria";
import { EMPTY_MORE_FILTERS, type PropertySearchMoreFilters } from "@/lib/property-search-url/moreFilters.types";
import { LANDING_CATEGORY_SLUGS } from "@/lib/property-search-url/landingUrl.config";
import type { PropertySearchCriteria, TransactionSlug } from "@/lib/property-search-url/searchUrl.types";
import { ALL_PROPERTY_TYPES, type MegaMenuColumn } from "./buy-mega-menu-data";

const BUDGET_HOMES_RANGE = { min: 5_000, max: 25_000 };
const BUDGET_STEPS = { low: 10_000, mid: 15_000, high: 25_000 };

const RESIDENTIAL_BUDGET_TYPES = ["flat-apartment", "bungalow-villa"];

type RentCriteria = Partial<
  Pick<PropertySearchCriteria, "propertyTypes" | "postedBy" | "budgetMin" | "budgetMax">
> & {
  category?: keyof typeof LANDING_CATEGORY_SLUGS;
  transaction?: TransactionSlug;
  more?: Partial<PropertySearchMoreFilters>;
};

function buildRentUrl(
  city: string,
  {
    category = "residential",
    transaction = "property-for-rent",
    more,
    ...filters
  }: RentCriteria = {},
) {
  return buildSearchUrl(
    normalizeSearchCriteria({
      transaction,
      category: LANDING_CATEGORY_SLUGS[category],
      cityName: city === ALL_INDIA_LABEL ? undefined : city,
      ...filters,
      more: { ...EMPTY_MORE_FILTERS, ...more },
      page: 1,
    } as PropertySearchCriteria),
  );
}

export function buildRentMegaMenuColumns(city: string): MegaMenuColumn[] {
  const budgetLink = (label: string, budgetMin?: number, budgetMax?: number) => ({
    label,
    href: buildRentUrl(city, { budgetMin, budgetMax }),
  });

  return [
    {
      title: "Popular Choices",
      links: [
        {
          label: "Owner Properties",
          href: buildRentUrl(city, {
            category: "all",
            propertyTypes: ALL_PROPERTY_TYPES,
            postedBy: ["buyer_owner_tenant"],
          }),
        },
        {
          label: "Furnished Homes",
          href: buildRentUrl(city, { more: { furnishingStatuses: ["furnished"] } }),
        },
        {
          label: "Budget Homes",
          href: buildRentUrl(city, {
            propertyTypes: RESIDENTIAL_BUDGET_TYPES,
            budgetMin: BUDGET_HOMES_RANGE.min,
            budgetMax: BUDGET_HOMES_RANGE.max,
          }),
        },
        {
          label: `PG for rent in ${city}`,
          href: buildRentUrl(city, { category: "pg-co-living" }),
        },
      ],
    },
    {
      title: "Property Types",
      links: [
        {
          label: `Flat for rent in ${city}`,
          href: buildRentUrl(city, { propertyTypes: ["flat-apartment"] }),
        },
        {
          label: `House for rent in ${city}`,
          href: buildRentUrl(city, { propertyTypes: ["bungalow-villa"] }),
        },
        {
          label: `Villa for rent in ${city}`,
          href: buildRentUrl(city, { propertyTypes: ["bungalow-villa"] }),
        },
        {
          label: `PG in ${city}`,
          href: buildRentUrl(city, { category: "pg-co-living" }),
        },
        {
          label: `Office space in ${city}`,
          href: buildRentUrl(city, {
            category: "commercial",
            transaction: "property-for-lease",
            propertyTypes: ["office"],
          }),
        },
        {
          label: `Students Hostels in ${city}`,
          href: buildRentUrl(city, {
            category: "pg-co-living",
            more: { tenantPreferences: ["student"] },
          }),
        },
      ],
    },
    {
      title: "Budget",
      links: [
        budgetLink("Under ₹ 10000", undefined, BUDGET_STEPS.low),
        budgetLink("₹10000 to ₹15000", BUDGET_STEPS.low, BUDGET_STEPS.mid),
        budgetLink("₹15000 to ₹25000", BUDGET_STEPS.mid, BUDGET_STEPS.high),
        budgetLink("Above ₹25000", BUDGET_STEPS.high),
      ],
    },
    {
      title: "Explore",
      links: [
        {
          label: `Localities in ${city}`,
          href: buildTopLocalitiesHref(city, { category: "all", listingType: "rent-lease" }),
        },
        { label: "Share your requirement", href: "/requirement" },
      ],
    },
  ];
}
