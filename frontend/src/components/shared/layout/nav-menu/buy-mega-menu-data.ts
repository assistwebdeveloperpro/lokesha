import { ALL_INDIA_LABEL } from "@/components/shared/layout/city-selector/citySelector.shared";
import { DEFAULT_TOP_LOCALITIES_SCOPE } from "@/components/landing/home/top-localities/topLocalitiesScope";
import { buildTopLocalitiesHref } from "@/components/landing/home/top-localities/topLocalitiesUrl";
import { buildSearchUrl } from "@/lib/property-search-url/buildSearchUrl";
import { normalizeSearchCriteria } from "@/lib/property-search-url/normalizeSearchCriteria";
import { LANDING_CATEGORY_SLUGS } from "@/lib/property-search-url/landingUrl.config";
import type { PropertySearchCriteria } from "@/lib/property-search-url/searchUrl.types";
import { toUrlSegment } from "@/lib/property-search-url/slug";
import { NEW_PROJECTS_HREF, PROPERTY_TYPES } from "@/components/landing/home/hero-banner/heroBanner.shared";

export type MegaMenuLink = {
  label: string;
  href: string;
};

export type MegaMenuColumn = {
  title: string;
  links: MegaMenuLink[];
};

const RUPEES_PER_LAC = 100_000;
const RUPEES_PER_CRORE = 10_000_000;

const BUDGET_HOMES_RANGE = { min: 5 * RUPEES_PER_LAC, max: 50 * RUPEES_PER_LAC };
const PREMIUM_HOMES_MIN = 1.5 * RUPEES_PER_CRORE;

const RESIDENTIAL_BUDGET_TYPES = ["flat-apartment", "bungalow-villa"];

// Every sub type of residential, commercial, plot and land
export const ALL_PROPERTY_TYPES = PROPERTY_TYPES.all.map(toUrlSegment);
const PLOT_TYPES = ["residential-plot", "industrial-plot", "commercial-plot"];

type BuyCriteria = Partial<
  Pick<
    PropertySearchCriteria,
    "propertyTypes" | "constructionStatuses" | "postedBy" | "budgetMin" | "budgetMax"
  >
> & { category?: keyof typeof LANDING_CATEGORY_SLUGS };

function buildBuyUrl(city: string, { category = "residential", ...filters }: BuyCriteria = {}) {
  return buildSearchUrl(
    normalizeSearchCriteria({
      transaction: "property-for-sale",
      category: LANDING_CATEGORY_SLUGS[category],
      cityName: city === ALL_INDIA_LABEL ? undefined : city,
      ...filters,
      page: 1,
    } as PropertySearchCriteria),
  );
}

export function buildBuyMegaMenuColumns(city: string): MegaMenuColumn[] {
  const budgetLink = (label: string, budgetMin?: number, budgetMax?: number) => ({
    label,
    href: buildBuyUrl(city, { budgetMin, budgetMax }),
  });

  return [
    {
      title: "Popular Choices",
      links: [
        {
          label: "Ready to Move",
          href: buildBuyUrl(city, { constructionStatuses: ["ready-to-move"] }),
        },
        {
          label: "Owner Properties",
          href: buildBuyUrl(city, {
            category: "all",
            propertyTypes: ALL_PROPERTY_TYPES,
            postedBy: ["buyer_owner_tenant"],
          }),
        },
        {
          label: "Budget Homes",
          href: buildBuyUrl(city, {
            propertyTypes: RESIDENTIAL_BUDGET_TYPES,
            budgetMin: BUDGET_HOMES_RANGE.min,
            budgetMax: BUDGET_HOMES_RANGE.max,
          }),
        },
        {
          label: "Premium Homes",
          href: buildBuyUrl(city, {
            propertyTypes: ["flat-apartment"],
            budgetMin: PREMIUM_HOMES_MIN,
          }),
        },
        { label: "New Projects", href: NEW_PROJECTS_HREF },
      ],
    },
    {
      title: "Property Types",
      links: [
        {
          label: `Flats in ${city}`,
          href: buildBuyUrl(city, { propertyTypes: ["flat-apartment"] }),
        },
        {
          label: `Villa in ${city}`,
          href: buildBuyUrl(city, { propertyTypes: ["bungalow-villa"] }),
        },
        {
          label: `Plot in ${city}`,
          href: buildBuyUrl(city, { category: "plot-land", propertyTypes: PLOT_TYPES }),
        },
        {
          label: `Office space in ${city}`,
          href: buildBuyUrl(city, { category: "commercial", propertyTypes: ["office"] }),
        },
        {
          label: `Commercial space in ${city}`,
          href: buildBuyUrl(city, { category: "commercial" }),
        },
      ],
    },
    {
      title: "Budget",
      links: [
        budgetLink("Under ₹50 Lac", undefined, 50 * RUPEES_PER_LAC),
        budgetLink("₹50 Lac to ₹1 Cr", 50 * RUPEES_PER_LAC, RUPEES_PER_CRORE),
        budgetLink("₹1 Cr to ₹1.5 Cr", RUPEES_PER_CRORE, PREMIUM_HOMES_MIN),
        budgetLink("Above ₹1.5 Cr", PREMIUM_HOMES_MIN),
      ],
    },
    {
      title: "Explore",
      links: [
        {
          label: `Localities in ${city}`,
          href: buildTopLocalitiesHref(city, DEFAULT_TOP_LOCALITIES_SCOPE),
        },
        { label: `Projects in ${city}`, href: NEW_PROJECTS_HREF },
      ],
    },
  ];
}
