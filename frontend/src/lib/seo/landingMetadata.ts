import type { Metadata } from "next";
import { ALL_INDIA_LABEL } from "@/components/shared/layout/city-selector/citySelector.shared";
import { buildLandingUrl } from "@/lib/property-search-url/buildLandingUrl";
import type { LandingSelection } from "@/lib/property-search-url/parseLandingUrl";
import {
  LANDING_ROUTES,
  type LandingCategory,
  LandingTransaction,
} from "@/lib/property-search-url/landingUrl.config";
import { SITE_NAME } from "@/lib/siteUrl";
import { buildPageMetadata } from "./pageMetadata";

type Copy = { title: string; description: string };

type CopyBuilder = (place: string) => Copy;

export const DEFAULT_PLACE = "India";

const withSiteName = (title: string) => `${title} | ${SITE_NAME}`;

export const buildHomeCopy: CopyBuilder = (place) => ({
  title: withSiteName(`Property in ${place}: Buy, Sell & Rent`),
  description: `Find flats, houses, villas, plots, commercial spaces and PGs to buy, sell or rent in ${place}. Connect directly with verified owners, builders and agents on ${SITE_NAME}.`,
});

export const HOME_TITLE = buildHomeCopy(DEFAULT_PLACE).title;

const COPY: Record<string, CopyBuilder> = {
  "residential:buy": (place) => ({
    title: withSiteName(`Buy Property in ${place}: Flats & Houses`),
    description: `Browse verified flats, apartments, independent houses and villas to buy in ${place}. Compare prices, photos and locations, and contact owners and builders directly on ${SITE_NAME}.`,
  }),
  "residential:rent": (place) => ({
    title: withSiteName(`Rent Property in ${place}: Flats & Houses`),
    description: `Find flats, apartments and houses for rent in ${place}. Explore furnished and unfurnished homes, check rent and amenities, and contact owners directly on ${SITE_NAME}.`,
  }),
  "commercial:buy": (place) => ({
    title: withSiteName(
      `Commercial Property for Sale in ${place}: Shops, Offices & Showrooms`,
    ),
    description: `Explore shops, offices, showrooms and warehouses for sale in ${place}. View prices, area and photos, and connect with owners and builders on ${SITE_NAME}.`,
  }),
  "commercial:lease": (place) => ({
    title: withSiteName(
      `Commercial Property for Rent in ${place}: Shops, Offices & Showrooms`,
    ),
    description: `Find shops, offices, showrooms and warehouses for rent or lease in ${place}. Compare options and contact property owners directly on ${SITE_NAME}.`,
  }),
  "pg-co-living:rent": (place) => ({
    title: withSiteName(`PG in ${place} for Boys & Girls: Rooms with Food`),
    description: `Discover PG rooms, hostels and co-living spaces for boys and girls in ${place}, with food options. Filter by sharing type and budget, and contact owners directly on ${SITE_NAME}.`,
  }),
  "plot-land:buy": (place) => ({
    title: withSiteName(
      `Residential Plots, Industrial Plots, Commercial Plots & Land for Sale in ${place}`,
    ),
    description: `Browse residential, industrial and commercial plots and land for sale in ${place}. Check area, price and location, and contact sellers directly on ${SITE_NAME}.`,
  }),
  "plot-land:rent": (place) => ({
    title: withSiteName(`Plots & Land for Rent in ${place}`),
    description: `Find plots and land available for rent or lease in ${place}. Compare options and contact owners directly on ${SITE_NAME}.`,
  }),
};

const FALLBACK_COPY: CopyBuilder = (place) => ({
  title: withSiteName(`Property in ${place}`),
  description: `Buy, sell and rent residential and commercial properties in ${place} on ${SITE_NAME}.`,
});

const KEYWORD_TERMS: Record<LandingCategory, string[]> = {
  residential: ["flats", "apartments", "houses", "villas"],
  commercial: ["office space", "shops", "showrooms", "warehouses"],
  "pg-co-living": ["PG", "hostels", "co-living"],
  "plot-land": ["plots", "land"],
  all: ["flats", "houses", "office space", "plots", "land"],
};

const ACTION_TERMS: Record<LandingTransaction, string> = {
  buy: "for sale",
  rent: "for rent",
  lease: "for lease",
};

// "All India" and a missing city both read as India
export const toPlace = (cityName: string | null | undefined) =>
  !cityName || cityName === ALL_INDIA_LABEL ? DEFAULT_PLACE : cityName;

export function buildHomeMetadata(cityName?: string | null): Metadata {
  const place = toPlace(cityName);

  return {
    ...buildPageMetadata({ ...buildHomeCopy(place), path: "/" }),
    keywords: [
      SITE_NAME,
      `buy property in ${place}`,
      `rent property in ${place}`,
      `sell property in ${place}`,
      `flats for sale in ${place}`,
      `houses for rent in ${place}`,
      `plots and land in ${place}`,
      `commercial property in ${place}`,
      `PG in ${place}`,
    ],
  };
}

// Mirrors buildLandingUrl: a category without the transaction uses its first route, e.g. PG is rent only
function resolveTransaction({
  category,
  transaction,
}: LandingSelection): LandingTransaction {
  const routes = LANDING_ROUTES.filter((route) => route.category === category);
  const route =
    routes.find((candidate) => candidate.transactions.includes(transaction)) ??
    routes[0];
  return route.transactions.includes(transaction)
    ? transaction
    : route.transactions[0];
}

export function getLandingCopy(selection: LandingSelection): Copy {
  const place = toPlace(selection.cityName);
  const build =
    COPY[`${selection.category}:${resolveTransaction(selection)}`] ??
    FALLBACK_COPY;
  return build(place);
}

export function buildLandingSeoMetadata(selection: LandingSelection): Metadata {
  const place = toPlace(selection.cityName);
  const action = ACTION_TERMS[resolveTransaction(selection)];

  return {
    ...buildPageMetadata({
      ...getLandingCopy(selection),
      path: buildLandingUrl(selection),
    }),
    keywords: KEYWORD_TERMS[selection.category].map(
      (term) => `${term} ${action} in ${place}`,
    ),
  };
}
