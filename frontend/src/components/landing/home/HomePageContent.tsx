import Header from "@/components/shared/layout/Header";
import LocationAutoDetect from "@/components/shared/layout/city-selector/LocationAutoDetect";
import HeroBanner from "./hero-banner/HeroBanner";
import type { HeroBannerInitialSelection } from "./hero-banner/useHeroBannerFilters";
import { CitySnapshotSection } from "./city-snapshot/CitySnapshotSection";
import { CommercialPropertiesSection } from "./commercial-properties/CommercialPropertiesSection";
import { FeaturedSection } from "./featured-projects/FeaturedSection";
import { IconicSection } from "./iconic-projects/IconicSection";
import { LimelightSection } from "./limelight-projects/LimelightSection";
import { NewlyLaunchedSection } from "./newly-launched-projects/NewlyLaunchedSection";
import { PopularSection } from "./popular-projects/PopularSection";
import { PropertyOptionsSection } from "./property-options/PropertyOptionsSection";
import { PgFeaturedSection } from "./pg/featured/PgFeaturedSection";
import { PgRecentlyAddedSection } from "./pg/recently-added/PgRecentlyAddedSection";
import { PgTopOwnersSection } from "./pg/top-owners/PgTopOwnersSection";
import { PgTypeCardsSection } from "./pg/type-cards/PgTypeCardsSection";
import { PlotLandCategoriesSection } from "./plot-land/categories/PlotLandCategoriesSection";
import { PlotLandFeaturedSection } from "./plot-land/featured/PlotLandFeaturedSection";
import { PlotLandRecentlyAddedSection } from "./plot-land/recently-added/PlotLandRecentlyAddedSection";
import { RecentlyAddedSection } from "./recently-added-projects/RecentlyAddedSection";
import { ResidentialPropertiesSection } from "./residential-properties/ResidentialPropertiesSection";
import { TopLocalitiesSection } from "./top-localities/TopLocalitiesSection";
import { WhyChooseSection } from "./why-choose-us/WhyChooseSection";

export function HomePageContent(initialSelection: HeroBannerInitialSelection) {
  return (
    <div className="flex min-h-full flex-none flex-col font-sans">
      <Header showCitySelector />
      <main className="flex flex-1 flex-col">
        <HeroBanner {...initialSelection} />
        <LimelightSection />
        <FeaturedSection />
        <IconicSection />
        <RecentlyAddedSection />
        <PgRecentlyAddedSection />
        <PlotLandRecentlyAddedSection />
        <PlotLandCategoriesSection />
        <PlotLandFeaturedSection />
        <PgTypeCardsSection />
        <PgFeaturedSection />
        <ResidentialPropertiesSection />
        <CommercialPropertiesSection />
        <TopLocalitiesSection />
        <PgTopOwnersSection />
        <PopularSection />
        <WhyChooseSection />
        <NewlyLaunchedSection />
        <CitySnapshotSection />
        <PropertyOptionsSection />
      </main>
      <LocationAutoDetect />
    </div>
  );
}
