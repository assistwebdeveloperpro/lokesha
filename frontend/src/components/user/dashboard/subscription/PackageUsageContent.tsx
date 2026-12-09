"use client";

import { Building2, ChartColumn } from "lucide-react";
import { fetchPropertyLeadUsage } from "@/services/shared/userSubscription.service";
import ListingSummaryTiles from "./ListingSummaryTiles";
import PagedSection from "./PagedSection";
import { ListingSummaryTilesSkeleton, PropertyLeadUsageSkeleton } from "./PackageUsageSkeletons";
import PropertyLeadUsageList from "./PropertyLeadUsageList";
import SectionPanel from "./SectionPanel";
import { usePagedList } from "./usePagedList";
import { useSubscriptionOverview } from "./useSubscriptionOverview";

const USAGE_ERROR = "We could not load your property usage. Please try again.";

function PropertyUsageSection() {
  const { page, items, total, isLoading, error, changePage, reload } = usePagedList(fetchPropertyLeadUsage, USAGE_ERROR);

  return (
    <SectionPanel
      id="usage-heading"
      icon={Building2}
      title="Leads per property"
      description="How many leads each listing has received against its limit"
    >
      <PagedSection
        isLoading={isLoading}
        error={error}
        total={total}
        page={page}
        skeleton={<PropertyLeadUsageSkeleton />}
        emptyTitle="No published properties yet"
        emptyText="Once a property goes live you can follow its leads here."
        onRetry={reload}
        onPageChange={changePage}
      >
        <PropertyLeadUsageList properties={items} />
      </PagedSection>
    </SectionPanel>
  );
}

export default function PackageUsageContent() {
  const { overview, isLoading, error } = useSubscriptionOverview();

  return (
    <div className="w-full px-0 py-0 sm:px-6 lg:px-6">
      <header className="flex items-center gap-3">
        <span className="bg-linear-to-r-navy-blue flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-md">
          <ChartColumn className="h-5 w-5" strokeWidth={1.75} aria-hidden />
        </span>
        <div>
          <h1 className="font-display text-lg font-bold text-slate-800 lg:text-xl">My Package Usage</h1>
          <p className="text-sm text-slate-500">Track your listings and the leads on each property</p>
        </div>
      </header>

      <div className="mt-6 space-y-8">
        {isLoading ? <ListingSummaryTilesSkeleton /> : error || !overview ? null : <ListingSummaryTiles summary={overview.summary} />}
        <PropertyUsageSection />
      </div>
    </div>
  );
}
