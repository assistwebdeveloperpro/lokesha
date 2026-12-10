"use client";

import { BadgeCheck, BadgePercent, Building2, Flame, Home, Landmark, Sparkles, Star, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { createElement } from "react";
import { PropertyBrochureButton } from "@/components/landing/property-brochure/PropertyBrochureButton";
import { PropertyContactButton } from "@/components/landing/property-contact/PropertyContactButton";
import { SharePropertyButton } from "@/components/landing/property-share/SharePropertyButton";
import { SavePropertyButton } from "@/components/landing/saved-properties/SavePropertyButton";
import { buildPropertyDetailsUrl } from "@/lib/property-search-url/propertyDetailsUrl";
import { buildSearchListingFacts, formatSearchListingPrice } from "./buildSearchListingFacts";
import { getSearchListingAreaParts } from "./formatSearchListingArea";
import { PropertySearchListingImageSlider } from "./PropertySearchListingImageSlider";
import { getSearchListingMetricIcon } from "./searchListingMetricIcon";
import type { PublicSearchListing, PublicSearchPromotionBadge } from "./publicSearchListing.types";

type PropertySearchListingCardProps = {
  listing: PublicSearchListing;
};

const listerInitial = (name: string | null | undefined) =>
  name?.trim().charAt(0).toUpperCase() || "P";

type PromotionBadge = { label: string; icon: LucideIcon; backgroundClassName: string; textClassName: string };

const PROMOTION_BADGES: Record<PublicSearchPromotionBadge, PromotionBadge> = {
  limelight: { label: "Limelight", icon: Sparkles, backgroundClassName: "bg-orange-600", textClassName: "text-white" },
  featured: { label: "Featured", icon: Star, backgroundClassName: "bg-navy-blue", textClassName: "text-white" },
  iconic: { label: "Iconic", icon: Landmark, backgroundClassName: "bg-sky-700", textClassName: "text-white" },
  popular: { label: "Popular", icon: Flame, backgroundClassName: "bg-pink-100", textClassName: "text-pink-700" },
};

// Skewed layer flush to the corner, its bottom right edge slants towards the top and stays rounded
const PROMOTION_SHAPE_CLASS_NAME =
  "absolute inset-y-0 -left-4 right-0 -z-10 -skew-x-18 rounded-br-lg shadow-sm";

type StatusBadge = { label: string; className: string; icon?: LucideIcon };

const STATUS_BADGES: Record<string, StatusBadge> = {
  "Under Construction": { label: "Under construction", className: "border border-white bg-linear-to-r from-blue-950 to-blue-700 text-[9.8px] text-white" },
  "Ready to Move": {
    label: "Ready to move",
    className: "bg-linear-to-r from-emerald-500 to-emerald-800 text-[10px] text-white",
  },
};

const SAMPLE_HOUSE_BADGE: StatusBadge = {
  label: "Sample house ready",
  className: "bg-white text-[10px] text-black",
  icon: Home,
};

// Construction status wins over the sample house, only one badge is shown
function resolveStatusBadge({ constructionStatus, sampleHouseAvailability }: PublicSearchListing) {
  const status = constructionStatus ? STATUS_BADGES[constructionStatus] : null;
  if (status) return status;
  return sampleHouseAvailability === "available" ? SAMPLE_HOUSE_BADGE : null;
}

function bedroomLabel(bedrooms: number[]) {
  if (bedrooms.length === 0) return null;
  const unique = [...new Set(bedrooms)].sort((a, b) => a - b);
  return `${unique.join(", ")} BHK`;
}

type SearchListingMetricChipProps = {
  label: string;
  value: string;
  unit?: string;
};

function SearchListingMetricChip({ label, value, unit }: SearchListingMetricChipProps) {
  return (
    <li className="flex min-w-0 flex-col gap-0.5 rounded-lg border border-slate-200 bg-slate-100/20 px-2.5 py-1.5">
      <span className="text-[11px] font-medium leading-tight text-slate-500 sm:text-xs">{label}</span>
      <span className="inline-flex min-w-0 items-center gap-1 text-xs font-semibold leading-snug text-slate-800 sm:text-sm">
        {createElement(getSearchListingMetricIcon(label), {
          className: "h-3.5 w-3.5 shrink-0 text-sky-600",
          "aria-hidden": true,
        })}
        <span className="truncate tabular-nums" title={unit ? `${value} ${unit}` : value}>
          {value}
          {unit ? <span className="ml-1 text-[10px] font-medium text-slate-500 sm:text-xs">{unit}</span> : null}
        </span>
      </span>
    </li> 
  );
}

export function PropertySearchListingCard({ listing }: PropertySearchListingCardProps) {
  const detailsHref = buildPropertyDetailsUrl({
    id: listing.id,
    bedrooms: listing.bedrooms,
    carpetArea: listing.carpetAreaMin,
    carpetAreaUnit: listing.carpetAreaUnit,
    propertySubType: listing.propertySubType,
    propertyType: listing.propertyType,
    listingType: listing.listingType,
    locality: listing.locality,
    city: listing.city,
  });

  const images = listing.imageUrls?.length ? listing.imageUrls : listing.imageUrl ? [listing.imageUrl] : [];
  const areaParts = getSearchListingAreaParts(listing);
  const bhk = bedroomLabel(listing.bedrooms);
  const facts = buildSearchListingFacts(listing);
  const priceValue = formatSearchListingPrice(listing);
  const promotion = listing.promotionBadge ? PROMOTION_BADGES[listing.promotionBadge] : null;
  const status = resolveStatusBadge(listing);

  return (
    <>
    <article
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-sky-200/80 hover:shadow-lg"
    >
      <div className="flex flex-col lg:flex-row">
        <Link
          href={detailsHref}
          draggable={false}
          className="relative block aspect-16/10 w-full shrink-0 overflow-hidden bg-slate-100 lg:aspect-auto lg:min-h-60 lg:w-[38%] lg:max-w-88"
        >
          {images.length > 0 ? (
            <PropertySearchListingImageSlider images={images} alt={listing.title} />
          ) : (
            <div className="flex h-full min-h-44 w-full flex-col items-center justify-center gap-2 text-slate-400">
              <Building2 className="h-10 w-10" aria-hidden />
              <span className="text-xs font-medium">No image</span>
            </div>
          )}
          {status ? (
            <span className={`absolute right-2 top-2 z-10 inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-semibold shadow-sm ${status.className}`}>
              {status.icon ? createElement(status.icon, { className: "h-3 w-3", "aria-hidden": true }) : null}
              {status.label}
            </span>
          ) : null}
          <div className="absolute left-0 top-0 z-10 flex flex-wrap items-start gap-1.5">
            {promotion ? (
              <span
                className={`relative inline-flex items-center gap-1 py-1.5 pl-2.5 pr-5 text-xs font-semibold ${promotion.textClassName}`}
              >
                <span aria-hidden className={`${PROMOTION_SHAPE_CLASS_NAME} ${promotion.backgroundClassName}`} />
                {createElement(promotion.icon, { className: "h-3 w-3", "aria-hidden": true })}
                {promotion.label}
              </span>
            ) : null}
          </div>
        </Link>

        <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <Link href={detailsHref} className="group/title min-w-0 flex-1">
              <h3 className="font-display text-lg font-bold leading-snug text-slate-900 transition group-hover/title:text-navy-blue sm:text-xl">
                {listing.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-sm text-slate-600">{listing.subtitle}</p>
            </Link>
            <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
              {listing.isZeroBrokerage ? (
                <span className="inline-flex items-center gap-0.5 rounded-lg bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-800">
                  <BadgePercent className="h-3 w-3" aria-hidden />
                  Zero Brokerage
                </span>
              ) : null}
              {listing.reraRegistered ? (
                <span className="inline-flex items-center gap-0.5 rounded-lg bg-emerald-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                  <BadgeCheck className="h-3 w-3" aria-hidden />
                  RERA
                </span>
              ) : null}
            </div>
          </div>

          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            <SearchListingMetricChip label="Price" value={priceValue} />
            {bhk ? (
              <SearchListingMetricChip label="Configuration" value={listing.categoryLabel || bhk} />
            ) : null}
            {listing.carpetAreaMin !== null ? (
              <SearchListingMetricChip label="Area" value={areaParts?.range ?? "—"} unit={areaParts?.unit} />
            ) : null}
            {facts.map(({ label, value }) => (
              <SearchListingMetricChip key={`${label}-${value}`} label={label} value={value} />
            ))}
          </ul>

          <div className="mt-auto w-full min-w-0 pt-4">
          <div className="flex w-full min-w-0 flex-wrap items-center gap-3 border-t border-slate-200 pt-4">
            <div className="flex min-w-0 max-w-full items-center gap-2">
              <span
                aria-hidden
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-sm font-bold text-navy-blue"
              >
                {listerInitial(listing.listerName)}
              </span>
              <p className="min-w-0 truncate text-sm font-semibold text-slate-800">
                {listing.listerName ?? "Private listing"}
              </p>
            </div>

            <div className="ml-auto flex w-full min-w-0 flex-wrap items-center gap-2 sm:w-auto sm:justify-end">
              <SavePropertyButton propertyId={listing.id} />
              <SharePropertyButton
                propertyId={listing.id}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:cursor-pointer hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700"
              />
              {listing.hasBrochure ? (
                <PropertyBrochureButton
                  propertyId={listing.id}
                  className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 hover:cursor-pointer rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700"
                >
                  Brochure
                </PropertyBrochureButton>
              ) : null}
              <PropertyContactButton
                propertyId={listing.id}
                postedBy={listing.postedBy}
                className="min-h-10 shrink-0 rounded-xl bg-navy-blue px-4 text-xs font-semibold text-white transition hover:cursor-pointer hover:opacity-90 sm:text-sm"
              />
            </div>
          </div>
          </div>
        </div>
      </div>
    </article>
    </>
  );
}
