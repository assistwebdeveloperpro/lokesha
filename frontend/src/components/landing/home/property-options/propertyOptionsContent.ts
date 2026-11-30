import { ALL_INDIA_LABEL } from "@/components/shared/layout/city-selector/citySelector.shared";
import { buildSearchUrl } from "@/lib/property-search-url/buildSearchUrl";
import { normalizeSearchCriteria } from "@/lib/property-search-url/normalizeSearchCriteria";
import type { PropertySearchCriteria } from "@/lib/property-search-url/searchUrl.types";
import type { TopLocality } from "@/services/topLocalities.service";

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

function buildUrl(city: string, criteria: Partial<PropertySearchCriteria>) {
  return buildSearchUrl(
    normalizeSearchCriteria({
      transaction: "property-for-sale",
      category: "residential-real-estate",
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
