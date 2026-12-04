import { ALL_INDIA_LABEL } from "@/components/shared/layout/city-selector/citySelector.shared";
import { buildSearchUrl } from "@/lib/property-search-url/buildSearchUrl";
import { normalizeSearchCriteria } from "@/lib/property-search-url/normalizeSearchCriteria";
import type { PropertySearchCriteria } from "@/lib/property-search-url/searchUrl.types";
import type { TopLocality } from "@/services/landing/topLocalities.service";
import type { PropertySearchMoreFilters } from "@/lib/property-search-url/moreFilters.types";
import { PG_FOOD_AVAILABLE_OPTIONS } from "../pg/type-cards/pgTypeCategories";

export type PropertyOption = {
  label: string;
  href: string;
};

export type PropertyOptionsColumn = {
  id: string;
  title: string;
  options: PropertyOption[];
};

const LAKH = 100_000;
const CRORE = 100 * LAKH;

const BHK_COUNTS = [1, 2, 3, 4, 5];
const BUDGET_LIMITS = [50 * LAKH, 60 * LAKH, 70 * LAKH, 80 * LAKH, 90 * LAKH, CRORE, 2 * CRORE, 3 * CRORE, 4 * CRORE, 5 * CRORE];
const ABOVE_BUDGET = 5 * CRORE;

const RESIDENTIAL_TYPES = [
  { label: "Property", propertyTypes: [] },
  { label: "Flats", propertyTypes: ["flat-apartment"] },
  { label: "Bunglow", propertyTypes: ["bungalow-villa"] },
  { label: "Villa", propertyTypes: ["bungalow-villa"] },
  { label: "Penthouse", propertyTypes: ["penthouse"] },
];

export const getOptionsTitle = (city: string) =>
  `Property Options in ${city === ALL_INDIA_LABEL ? "India" : city}`;

function buildUrl(
  city: string,
  criteria: Partial<PropertySearchCriteria>,
  category: PropertySearchCriteria["category"] = "residential-real-estate",
) {
  return buildSearchUrl(
    normalizeSearchCriteria({
      transaction: "property-for-sale",
      category,
      cityName: city === ALL_INDIA_LABEL ? undefined : city,
      page: 1,
      ...criteria,
    } as PropertySearchCriteria),
  );
}

// 10000000 -> "₹1 Crore", 6000000 -> "₹60 Lakhs"
function formatBudgetLabel(value: number) {
  if (value >= CRORE) return `₹${value / CRORE} Crore`;
  return `₹${value / LAKH} Lakhs`;
}

function buildBhkColumn(city: string, place: string): PropertyOptionsColumn {
  return {
    id: "bhk",
    title: "Popular BHK Searches",
    options: BHK_COUNTS.map((bhk) => ({
      label: `${bhk} BHK Flats in ${place}`,
      href: buildUrl(city, { bedrooms: [bhk], propertyTypes: ["flat-apartment"] }),
    })),
  };
}

function buildLocalityColumn(
  city: string,
  localities: TopLocality[],
): PropertyOptionsColumn {
  return {
    id: "locality",
    title: "Popular House Searches by locality",
    options: localities.map(({ locality }) => ({
      label: `House for sale in ${locality}`,
      href: buildUrl(city, { localities: [locality] }),
    })),
  };
}

function buildBudgetColumn(city: string): PropertyOptionsColumn {
  const underOptions = BUDGET_LIMITS.map((limit) => ({
    label: `Properties Under ${formatBudgetLabel(limit)}`,
    href: buildUrl(city, { budgetMax: limit }),
  }));

  return {
    id: "budget",
    title: "Popular Property Searches by Budget",
    options: [
      ...underOptions,
      {
        label: `Properties Above ${formatBudgetLabel(ABOVE_BUDGET)}`,
        href: buildUrl(city, { budgetMin: ABOVE_BUDGET }),
      },
    ],
  };
}

function buildResidentialColumn(city: string, place: string): PropertyOptionsColumn {
  return {
    id: "residential",
    title: "Popular residential searches",
    options: RESIDENTIAL_TYPES.map(({ label, propertyTypes }) => ({
      label: `${label} for sale in ${place}`,
      href: buildUrl(city, { propertyTypes }),
    })),
  };
}

export function buildPropertyOptionsColumns(
  city: string,
  localities: TopLocality[],
): PropertyOptionsColumn[] {
  const place = city === ALL_INDIA_LABEL ? "India" : city;

  return [
    buildBhkColumn(city, place),
    buildLocalityColumn(city, localities),
    buildBudgetColumn(city),
    buildResidentialColumn(city, place),
  ];
}

export type CommercialLocalities = {
  all: TopLocality[];
  office: TopLocality[];
  shop: TopLocality[];
  showroom: TopLocality[];
};

const COMMERCIAL_CATEGORY = "commercial-real-estate";

const COMMERCIAL_SEARCHES = [
  { label: "Commercial Property", propertyTypes: [] },
  { label: "Office Space", propertyTypes: ["office"] },
  { label: "Shops", propertyTypes: ["shop"] },
  { label: "Showroom", propertyTypes: ["showroom"] },
];

function buildCommercialLocalityColumn(
  city: string,
  id: string,
  title: string,
  labelPrefix: string,
  propertyTypes: string[],
  localities: TopLocality[],
): PropertyOptionsColumn {
  return {
    id,
    title,
    options: localities.map(({ locality }) => ({
      label: `${labelPrefix} ${locality}`,
      href: buildUrl(city, { localities: [locality], propertyTypes }, COMMERCIAL_CATEGORY),
    })),
  };
}

export function buildCommercialOptionsColumns(
  city: string,
  { all, office, shop, showroom }: CommercialLocalities,
): PropertyOptionsColumn[] {
  const place = city === ALL_INDIA_LABEL ? "India" : city;

  return [
    {
      id: "commercial-searches",
      title: "Popular Commercial Searches",
      options: COMMERCIAL_SEARCHES.map(({ label, propertyTypes }) => ({
        label: `${label} for Sale in ${place}`,
        href: buildUrl(city, { propertyTypes }, COMMERCIAL_CATEGORY),
      })),
    },
    buildCommercialLocalityColumn(city, "office-localities", "Explore Office Spaces by Locality", "Office Spaces for Sale in", ["office"], office),
    buildCommercialLocalityColumn(city, "commercial-localities", "Popular Commercial Locality", "Commercial Property In", [], all),
    buildCommercialLocalityColumn(city, "shop-localities", "Explore Shops by Locality", "Shops for Sale in", ["shop"], shop),
    buildCommercialLocalityColumn(city, "showroom-localities", "Explore Showrooms by Locality", "Showrooms for Sale in", ["showroom"], showroom),
  ];
}

export type PlotLandLocalities = {
  commercialPlot: TopLocality[];
  plot: TopLocality[];
  residentialLand: TopLocality[];
  agricultureLand: TopLocality[];
};

const PLOT_LAND_CATEGORY = "plot-land";
const PLOT_TYPES = ["residential-plot", "industrial-plot", "commercial-plot"];

function buildPlotLandLocalityColumn(
  city: string,
  id: string,
  title: string,
  labelPrefix: string,
  propertyTypes: string[],
  localities: TopLocality[],
): PropertyOptionsColumn {
  return {
    id,
    title,
    options: localities.map(({ locality }) => ({
      label: `${labelPrefix} ${locality}`,
      href: buildUrl(city, { localities: [locality], propertyTypes }, PLOT_LAND_CATEGORY),
    })),
  };
}

export function buildPlotLandOptionsColumns(
  city: string,
  { commercialPlot, plot, residentialLand, agricultureLand }: PlotLandLocalities,
): PropertyOptionsColumn[] {
  return [
    buildPlotLandLocalityColumn(city, "commercial-plot-localities", "Popular Commercial Plot Searches by Locality", "Commercial Plots for sale in", ["commercial-plot"], commercialPlot),
    buildPlotLandLocalityColumn(city, "plot-localities", "Plots by Locality", "Plots for sale in", PLOT_TYPES, plot),
    buildPlotLandLocalityColumn(city, "residential-land-localities", "Residential Lands", "Residential Lands in", ["residential-land"], residentialLand),
    buildPlotLandLocalityColumn(city, "agriculture-land-localities", "Agriculture Land", "Agriculture Land in", ["agriculture-land"], agricultureLand),
  ];
}

export type PgLocalities = {
  boysWithFood: TopLocality[];
  girlsWithFood: TopLocality[];
};

const PG_CATEGORY = "pg-co-living";
const PG_GENDERS = { boys: "male", girls: "female" } as const;

function buildPgUrl(
  city: string,
  criteria: Partial<PropertySearchCriteria>,
  more: Partial<PropertySearchMoreFilters> = {},
) {
  return buildUrl(city, { transaction: "property-for-rent", ...criteria, more } as Partial<PropertySearchCriteria>, PG_CATEGORY);
}

function buildPgLocalityColumn(
  city: string,
  id: string,
  title: string,
  label: "Boys" | "Girls",
  gender: string,
  localities: TopLocality[],
): PropertyOptionsColumn {
  return {
    id,
    title,
    options: localities.map(({ locality }) => ({
      label: `${label} PG in ${locality} with Food`,
      href: buildPgUrl(city, { localities: [locality], genders: [gender] }, { foods: PG_FOOD_AVAILABLE_OPTIONS }),
    })),
  };
}

export function buildPgOptionsColumns(city: string, { boysWithFood, girlsWithFood }: PgLocalities): PropertyOptionsColumn[] {
  const place = city === ALL_INDIA_LABEL ? "India" : city;

  return [
    {
      id: "pg-searches",
      title: "Popular PG Searches",
      options: [
        { label: `Boys PG in ${place}`, href: buildPgUrl(city, { genders: [PG_GENDERS.boys] }) },
        { label: `Girls PG in ${place}`, href: buildPgUrl(city, { genders: [PG_GENDERS.girls] }) },
        {
          label: `Boys PG in ${place} with Food`,
          href: buildPgUrl(city, { genders: [PG_GENDERS.boys] }, { foods: PG_FOOD_AVAILABLE_OPTIONS }),
        },
        {
          label: `Girls PG in ${place} with Food`,
          href: buildPgUrl(city, { genders: [PG_GENDERS.girls] }, { foods: PG_FOOD_AVAILABLE_OPTIONS }),
        },
        {
          label: `Student PG Accommodation in ${place}`,
          href: buildPgUrl(city, {}, { tenantPreferences: ["student"] }),
        },
      ],
    },
    buildPgLocalityColumn(city, "pg-boys-localities", "Popular Boys PG Searches by Locality", "Boys", PG_GENDERS.boys, boysWithFood),
    buildPgLocalityColumn(city, "pg-girls-localities", "Popular Girls PG Searches by Locality", "Girls", PG_GENDERS.girls, girlsWithFood),
  ];
}
