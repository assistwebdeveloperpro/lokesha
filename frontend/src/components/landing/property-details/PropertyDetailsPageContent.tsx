"use client";

import {
  Award,
  Armchair,
  BadgePercent,
  Layers,
  LayoutGrid,
  MapPin,
  CircleHelp,
  ScrollText,
} from "lucide-react";
import { PropertyViewTracker } from "@/components/landing/seen-properties/PropertyViewTracker";
import { PropertyDetailsAboutTabs } from "./PropertyDetailsAboutTabs";
import { PropertyDetailsAmenityGrid } from "./PropertyDetailsAmenityGrid";
import { PropertyDetailsBreadcrumbs } from "./PropertyDetailsBreadcrumbs";
import { PropertyDetailsDeveloperCard } from "./PropertyDetailsDeveloperCard";
import { PropertyDetailsFaqs } from "./PropertyDetailsFaqs";
import {
  hasPropertyDetailsFloorPlans,
  PropertyDetailsFloorPlans,
} from "./PropertyDetailsFloorPlans";
import { PropertyDetailsGallery } from "./PropertyDetailsGallery";
import { PropertyDetailsHeaderActions } from "./PropertyDetailsHeaderActions";
import { PropertyDetailsMap } from "./PropertyDetailsMap";
import { PropertyDetailsMapPlaceholder } from "./PropertyDetailsMapPlaceholder";
import { PropertyDetailsMobileStickyBar } from "./PropertyDetailsMobileStickyBar";
import { PropertyDetailsNearbyPlaces } from "./PropertyDetailsNearbyPlaces";
import { PropertyDetailsProjectUsps } from "./PropertyDetailsProjectUsps";
import { PropertyDetailsSection } from "./PropertyDetailsSection";
import { PropertyDetailsSimilarListings } from "./PropertyDetailsSimilarListings";
import { PropertyDetailsSummaryCard } from "./PropertyDetailsSummaryCard";
import { PropertyDetailsHeroPriceSection } from "./PropertyDetailsHeroPriceSection";
import {
  hasPropertyDetailsAboutSection,
  hasPropertyDetailsDeveloperSection,
  hasPropertyDetailsFaqs,
  hasPropertyDetailsText,
} from "./propertyDetailsSectionVisibility";
import type { PropertyDetailsView } from "./propertyDetails.types";
import { useIsHeaderStuck } from "./useIsHeaderStuck";

const PAGE_CONTAINER = "mx-auto w-full max-w-360 px-2 sm:px-4 lg:px-6";
const HERO_GRID =
  "grid grid-cols-1 items-stretch gap-4 lg:grid-cols-2 lg:gap-6 xl:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)]";

const withoutPriceNegotiable = <T extends { label: string }>(rows: T[]) =>
  rows.filter((row) => row.label.toLowerCase() !== "price negotiable");

const withoutCarParking = <T extends { label: string }>(rows: T[]) =>
  rows.filter((row) => row.label.toLowerCase() !== "car parking");

type PropertyDetailsPageContentProps = {
  details: PropertyDetailsView;
};

export function PropertyDetailsPageContent({ details }: PropertyDetailsPageContentProps) {
  const { listing } = details;
  const { sentinelRef, isStuck } = useIsHeaderStuck();
  const isProject = details.kind === "project";
  const isBuilderListing = isProject || listing.postedBy === "builder";
  const companyName = listing.builderName || details.poster.name;
  const summaryTitle = isProject ? "Project Overview" : "Property Details";
  const summaryGroups = isProject
    ? [
        {
          rows: withoutCarParking(
            withoutPriceNegotiable([...details.overviewRows, ...details.pricingRows]),
          ),
        },
      ]
    : [
        {
          rows: withoutPriceNegotiable([...details.propertyDetailRows, ...details.pricingRows]),
        },
      ];
  const showAboutSection = hasPropertyDetailsAboutSection(details.description, details.address);
  const showAmenitiesSection = details.amenities.length > 0;
  const showLocationSection = hasPropertyDetailsText(details.address);
  const showFloorPlanSection =
    details.kind === "project" &&
    hasPropertyDetailsFloorPlans(details.floorPlans, details.bhkConfigurations);
  const showDeveloperSection =
    details.kind === "project" && hasPropertyDetailsDeveloperSection(details.developer);
  const showFaqsSection = hasPropertyDetailsFaqs(details.faqs);

  return (
    <div className="bg-slate-50/60 pb-24 sm:pb-10">
      <PropertyViewTracker propertyId={listing.id} />
      <div className={`${PAGE_CONTAINER} pt-3 sm:pt-4`}>
        <PropertyDetailsBreadcrumbs items={details.breadcrumbs} />
      </div>

      <div ref={sentinelRef} aria-hidden className="h-px" />
      <div className="w-full sm:sticky sm:top-16 sm:z-30 sm:bg-slate-50 lg:top-15">
        <div
          className={`${PAGE_CONTAINER} flex flex-col gap-3 transition-[padding] duration-150 ${
            isStuck ? "sm:-mb-12 sm:py-6" : "sm:py-0"
          } lg:flex-row lg:items-center lg:justify-between lg:gap-6`}
        >
          <header className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <h1 className="font-display text-xl font-bold leading-tight text-navy-blue sm:text-2xl lg:text-2xl">
                {details.headlineTitle}
              </h1>
              {listing.isZeroBrokerage ? (
                <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-800">
                  <BadgePercent className="h-3.5 w-3.5" aria-hidden />
                  Zero Brokerage
                </span>
              ) : null}
            </div>
            {isBuilderListing && companyName ? (
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 sm:text-sm">
                By {companyName}
              </p>
            ) : null}
            <p className="flex items-center gap-1.5 text-sm text-slate-600">
              <MapPin className="h-4 w-4 shrink-0 text-sky-600" aria-hidden />
              <span>
                {listing.locality}, {listing.city}
              </span>
            </p>
            {!isBuilderListing ? (
              <p className="text-sm text-slate-600 sm:text-sm">{details.headlineSubtitle}</p>
            ) : null}
          </header>

          <PropertyDetailsHeaderActions
            postedBy={details.poster.postedBy}
            propertyId={listing.id}
            showBrochure={listing.hasBrochure}
          />
        </div>
      </div>

      <PropertyDetailsMobileStickyBar postedBy={details.poster.postedBy} propertyId={listing.id} />

      <div className={PAGE_CONTAINER}>
        <div className={`mt-3 sm:mt-4 ${HERO_GRID}`}>
          <div className="min-w-0 space-y-3">
            <PropertyDetailsGallery
              layout="hero"
              images={details.images}
              imageCategories={details.imageCategories}
              title={listing.title}
              subtitle={details.headlineSubtitle}
              showBrochure={listing.hasBrochure}
              propertyId={listing.id}
              showSampleHouseBadge={details.kind === "project" && details.isSampleHouseReady}
            />

            <PropertyDetailsHeroPriceSection listing={listing} />
          </div>

          <PropertyDetailsSummaryCard title={summaryTitle} groups={summaryGroups} />
        </div>

        <div className="mt-6 space-y-6 lg:mt-8">
          {showAboutSection ? (
            <PropertyDetailsSection title={details.aboutSectionTitle} icon={ScrollText}>
              <PropertyDetailsAboutTabs
                title={listing.title}
                address={details.address}
                description={details.description}
              />
            </PropertyDetailsSection>
          ) : null}

          {details.projectUsps.length > 0 ? (
            <PropertyDetailsSection title={isProject ? "Project USPs" : "Highlights"} icon={Award}>
              <PropertyDetailsProjectUsps items={details.projectUsps} />
            </PropertyDetailsSection>
          ) : null}

          {details.nearbyPlaces.length > 0 ? (
            <PropertyDetailsSection title="Location" icon={MapPin}>
              <PropertyDetailsNearbyPlaces items={details.nearbyPlaces} />
            </PropertyDetailsSection>
          ) : null}

          {showAmenitiesSection ? (
            <PropertyDetailsSection
              title={`${listing.title} - Amenities Details`}
              icon={LayoutGrid}
            >
              <PropertyDetailsAmenityGrid items={details.amenities} />
            </PropertyDetailsSection>
          ) : null}

          {!isProject && details.furnishingItems.length > 0 ? (
            <PropertyDetailsSection title="Furnishing Details" icon={Armchair}>
              <PropertyDetailsAmenityGrid items={details.furnishingItems} />
            </PropertyDetailsSection>
          ) : null}

          {showLocationSection ? (
            <PropertyDetailsSection title="Location" icon={MapPin}>
              {details.location ? (
                <PropertyDetailsMap
                  title={listing.title}
                  address={details.address}
                  latitude={details.location.latitude}
                  longitude={details.location.longitude}
                />
              ) : (
                <PropertyDetailsMapPlaceholder title={listing.title} address={details.address} />
              )}
            </PropertyDetailsSection>
          ) : null}

          {showFloorPlanSection ? (
            <PropertyDetailsSection title={`${listing.title} - Floor Plans`} icon={Layers}>
              <PropertyDetailsFloorPlans
                projectName={listing.title}
                plans={details.floorPlans}
                configurations={details.bhkConfigurations}
              />
            </PropertyDetailsSection>
          ) : null}

          {showDeveloperSection ? (
            <PropertyDetailsDeveloperCard developer={details.developer} />
          ) : null}

          {showFaqsSection ? (
            <PropertyDetailsSection title="FAQs" icon={CircleHelp}>
              <PropertyDetailsFaqs items={details.faqs} />
            </PropertyDetailsSection>
          ) : null}
        </div>

        <PropertyDetailsSimilarListings
          title={`Similar ${isProject ? "Projects" : "Properties"} in ${
            details.similarScope === "locality" ? `${listing.locality}, ${listing.city}` : listing.city
          }`}
          listings={details.similarListings}
        />
      </div>
    </div>
  );
}
