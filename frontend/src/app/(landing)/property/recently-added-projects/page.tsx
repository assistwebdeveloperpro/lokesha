import type { Metadata } from "next";
import { RecentlyAddedProjectsContent } from "@/components/landing/recently-added-projects/RecentlyAddedProjectsContent";
import Header from "@/components/shared/layout/Header";
import type { LimelightProjectsFilters } from "@/services/landing/limelightProjects.service";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Recently Added Projects | Lokesha",
  ogTitle: "Recently Added Projects",
  description:
    "Explore the recently added commercial projects on Lokesha and find your place with us.",
  path: "/property/recently-added-projects",
});

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const LISTING_TYPES = ["sale", "rent-lease"] as const;

const firstValue = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export default async function RecentlyAddedProjectsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const listingType = firstValue(params.listingType);
  const filters: LimelightProjectsFilters = {
    listingType: LISTING_TYPES.find((option) => option === listingType),
    category: "commercial",
    city: firstValue(params.city) || undefined,
  };

  return (
    <div className="flex min-h-full flex-1 flex-col bg-zinc-50 font-sans">
      <Header showCitySelector />
      <main className="flex flex-1 flex-col">
        <RecentlyAddedProjectsContent filters={filters} />
      </main>
    </div>
  );
}
