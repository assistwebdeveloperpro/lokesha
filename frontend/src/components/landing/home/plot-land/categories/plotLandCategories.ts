import { ALL_INDIA_LABEL } from "@/components/shared/layout/city-selector/citySelector.shared";
import { normalizeSearchCriteria } from "@/lib/property-search-url/normalizeSearchCriteria";
import type { PropertySearchCriteria } from "@/lib/property-search-url/searchUrl.types";

export type PlotLandCategory = {
  id: string;
  title: string;
  imageSrc: string;
  propertyTypes: string[];
};

const BANNER_PATH = "/assets/images/banner-images";

export const PLOT_LAND_CATEGORIES: PlotLandCategory[] = [
  {
    id: "agriculture-land",
    title: "Agriculture Land",
    imageSrc: `${BANNER_PATH}/agriculture-land.jpg`,
    propertyTypes: ["agriculture-land"],
  },
  {
    id: "industrial-land",
    title: "Industrial Land",
    imageSrc: `${BANNER_PATH}/industrial-land.jpg`,
    propertyTypes: ["industrial-land"],
  },
  {
    id: "residential-plot",
    title: "Residential Plots",
    imageSrc: `${BANNER_PATH}/residential-plots.png`,
    propertyTypes: ["residential-plot"],
  },
  {
    id: "commercial-plot",
    title: "Commercial Plots",
    imageSrc: `${BANNER_PATH}/commercial-plot.png`,
    propertyTypes: ["commercial-plot"],
  },
];

export function buildPlotLandCategoryCriteria(
  category: PlotLandCategory,
  transaction: PropertySearchCriteria["transaction"],
  city?: string,
): PropertySearchCriteria {
  return normalizeSearchCriteria({
    transaction,
    category: "plot-land",
    cityName: !city || city === ALL_INDIA_LABEL ? undefined : city,
    propertyTypes: category.propertyTypes,
    page: 1,
  } as PropertySearchCriteria);
}
