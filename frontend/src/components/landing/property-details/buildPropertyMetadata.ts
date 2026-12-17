import type { Metadata } from "next";
import { formatPriceShort } from "@/lib/recent-searches/buildSearchTitle";
import { buildShortPath } from "@/lib/property-share/propertyShare";
import {
  PROPERTY_FALLBACK_IMAGE_PATH,
  buildPageMetadata,
} from "@/lib/seo/pageMetadata";
import { SITE_NAME } from "@/lib/siteUrl";
import { getAssetUrl } from "@/services/apiClient";
import { subTypeLabel, transactionLabel } from "./buildPropertyDetailsView";
import type { PublicSearchListing } from "@/components/landing/property-search/property-list/publicSearchListing.types";
import type { PropertyDetailsView } from "./propertyDetails.types";

function buildPriceText({ price, priceMin, priceMax }: PublicSearchListing): string {
  const min = priceMin ?? price;
  const max = priceMax ?? price;
  if (!min && !max) return "";
  if (min && max && min !== max) {
    return `₹ ${formatPriceShort(min)} - ${formatPriceShort(max)}`;
  }
  return `₹ ${formatPriceShort((min || max) as number)}`;
}


function buildImageUrl(path: string | null | undefined): string | null {
  return path ? getAssetUrl(path) : null;
}

export function buildPropertyMetadata(details: PropertyDetailsView): Metadata {
  const { listing } = details;
  const price = buildPriceText(listing);

  const subType = subTypeLabel(listing.propertyType, listing.propertySubType);
  const headline = `${subType} for ${transactionLabel(listing)} at ${listing.title}`;
  const ogTitle = price ? `${headline} | ${price}` : headline;

  const place = listing.locality ? ` in ${listing.locality}` : "";
  const description = `Explore details, insights, pricing, and highlights about ${listing.title}${place} on Lokesha.`;

  return buildPageMetadata({
    title: `${ogTitle} | ${SITE_NAME}`,
    ogTitle,
    description,
    path: buildShortPath(listing.shortCode),
    image: buildImageUrl(details.images[0] ?? listing.imageUrl),
    fallbackImagePath: PROPERTY_FALLBACK_IMAGE_PATH,
  });
}
