import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/shared/layout/Header";
import { SitemapCityContent } from "@/components/landing/sitemap/SitemapCityContent";
import {
  loadCityProperties,
  loadCitySitemap,
} from "@/components/landing/sitemap/loadSitemap";
import { buildCitySitemapPath } from "@/lib/sitemap/sitemapData";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export const dynamic = "force-dynamic";

type CitySitemapPageProps = {
  params: Promise<{ city: string }>;
};

export async function generateMetadata({
  params,
}: CitySitemapPageProps): Promise<Metadata> {
  const { city: citySlug } = await params;
  const data = await loadCitySitemap(citySlug);
  if (!data) return { title: "Sitemap | Lokesha", robots: { index: false } };

  const { name, slug } = data.city;
  return buildPageMetadata({
    title: `Property in ${name} - Sitemap | Lokesha`,
    ogTitle: `Property in ${name}`,
    description: `Browse property for sale, rent and lease in ${name} by locality. Explore flats, commercial spaces, PGs, plots and land on Lokesha.`,
    path: buildCitySitemapPath(slug),
  });
}

export default async function CitySitemapPage({ params }: CitySitemapPageProps) {
  const { city: citySlug } = await params;
  const data = await loadCitySitemap(citySlug);
  if (!data) notFound();

  const properties = await loadCityProperties(data.city.name, 1);

  return (
    <div className="flex w-full flex-1 flex-col bg-white font-sans">
      <Header fixed />
      <main className="flex w-full flex-1 flex-col bg-slate-50">
        <SitemapCityContent
          data={data}
          propertyLinks={properties.links}
          propertyTotal={properties.total}
        />
      </main>
    </div>
  );
}
