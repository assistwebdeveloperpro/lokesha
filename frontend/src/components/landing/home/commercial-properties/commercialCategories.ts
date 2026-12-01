import { ALL_INDIA_LABEL } from "@/components/shared/layout/city-selector/citySelector.shared";
import { normalizeSearchCriteria } from "@/lib/property-search-url/normalizeSearchCriteria";
import type { PropertySearchCriteria } from "@/lib/property-search-url/searchUrl.types";

export type CommercialCategory = {
  id: string;
  title: string;
  imageSrc: string;
  propertyTypes: string[];
};

const BANNER_PATH = "/assets/images/banner-images";

export const COMMERCIAL_CATEGORIES: CommercialCategory[] = [
  {
    id: "office",
    title: "Offices",
    imageSrc: `${BANNER_PATH}/offices.png`,
    propertyTypes: ["office"],
  },
  {
    id: "shop",
    title: "Shops",
    imageSrc: `${BANNER_PATH}/shops.jpeg`,
    propertyTypes: ["shop"],
  },
  {
    id: "showroom",
    title: "Showrooms",
    imageSrc: `${BANNER_PATH}/showroom.jpg`,
    propertyTypes: ["showroom"],
  },
];

export function buildCommercialCategoryCriteria(
  category: CommercialCategory,
  city: string,
): PropertySearchCriteria {
  return normalizeSearchCriteria({
    transaction: "property-for-sale",
    category: "commercial-real-estate",
    cityName: city === ALL_INDIA_LABEL ? undefined : city,
    propertyTypes: category.propertyTypes,
    page: 1,
  } as PropertySearchCriteria);
}
