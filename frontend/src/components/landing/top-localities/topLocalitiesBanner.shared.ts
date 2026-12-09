const DEFAULT_BANNER_IMAGE = "/assets/images/banner-images/explore-locality-banner.png";

// Add a city key here to give it its own banner image
const BANNER_IMAGE_BY_CITY: Record<string, string> = {};

export function getLocalitiesBannerImage(city: string): string {
  return BANNER_IMAGE_BY_CITY[city.trim().toLowerCase()] ?? DEFAULT_BANNER_IMAGE;
}
