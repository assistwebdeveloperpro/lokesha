import type { Metadata } from "next";
import { TopLocalitiesContent } from "@/components/landing/top-localities/TopLocalitiesContent";
import Header from "@/components/shared/layout/Header";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Top Localities | Lokesha",
  ogTitle: "Top Localities",
  description: "Explore the top localities with the most listed properties on Lokesha.",
  path: "/property/top-localities",
});

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const firstValue = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export default async function TopLocalitiesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  return (
    <div className="flex min-h-full flex-1 flex-col bg-zinc-50 font-sans">
      <Header showCitySelector />
      <main className="flex flex-1 flex-col">
        <TopLocalitiesContent city={firstValue(params.city) || undefined} />
      </main>
    </div>
  );
}
