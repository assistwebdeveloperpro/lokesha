import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/shared/layout/Header";
import { SitemapSectionContent } from "@/components/landing/sitemap/SitemapSectionContent";
import {
  loadCityProperties,
  loadCitySitemap,
} from "@/components/landing/sitemap/loadSitemap";
import { buildSectionSitemapPath } from "@/lib/sitemap/sitemapData";
import { SITEMAP_SECTION_KEYS } from "@/lib/sitemap/sitemapLinks";
import { findCitySection } from "@/lib/sitemap/sitemapSections";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export const dynamic = "force-dynamic";

type SectionSitemapPageProps = {
  params: Promise<{ city: string; section: string }>;
  searchParams: Promise<{ page?: string }>;
};

const parsePage = (value?: string) => {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
};

async function loadSectionPage({
  params,
  searchParams,
}: SectionSitemapPageProps) {
  const [{ city: citySlug, section: sectionKey }, { page: pageParam }] =
    await Promise.all([params, searchParams]);
  const data = await loadCitySitemap(citySlug);
  if (!data) return null;

  const { city } = data;
  const path = buildSectionSitemapPath(city.slug, sectionKey);

  if (sectionKey === SITEMAP_SECTION_KEYS.properties) {
    const page = parsePage(pageParam);
    const { links, totalPages } = await loadCityProperties(city.name, page);
    return {
      city,
      path,
      title: `Properties in ${city.name}`,
      groups: [{ links }],
      pagination: {
        page,
        totalPages,
        hrefFor: (target: number) =>
          target > 1 ? `${path}?page=${target}` : path,
      },
    };
  }

  const section = findCitySection(data, sectionKey);
  return section
    ? {
        city,
        path,
        title: section.listTitle ?? section.title,
        groups: section.groups,
        searchable: true,
      }
    : null;
}

export async function generateMetadata(
  props: SectionSitemapPageProps,
): Promise<Metadata> {
  const data = await loadSectionPage(props);
  if (!data) return { title: "Sitemap | Lokesha", robots: { index: false } };

  return buildPageMetadata({
    title: `${data.title} - Sitemap | Lokesha`,
    ogTitle: data.title,
    description: `${data.title}. Browse every search and property link on Lokesha.`,
    path: data.path,
  });
}

export default async function SectionSitemapPage(
  props: SectionSitemapPageProps,
) {
  const data = await loadSectionPage(props);
  if (!data) notFound();

  return (
    <div className="flex w-full flex-1 flex-col bg-white font-sans">
      <Header fixed />
      <main className="flex w-full flex-1 flex-col bg-slate-50">
        <SitemapSectionContent
          city={data.city}
          title={data.title}
          groups={data.groups}
          pagination={"pagination" in data ? data.pagination : undefined}
          searchable={"searchable" in data}
        />
      </main>
    </div>
  );
}
