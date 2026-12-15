import { SITEMAP_PATH } from "@/lib/sitemap/sitemapData";
import type { SitemapLink } from "@/lib/sitemap/sitemapLinks";
import type { CitySitemapData } from "./loadSitemap";
import { SitemapCityBlocks } from "./SitemapCityBlocks";
import { SitemapHero } from "./SitemapHero";

type SitemapCityContentProps = {
  data: CitySitemapData;
  propertyLinks: SitemapLink[];
  propertyTotal: number;
};

export function SitemapCityContent(props: SitemapCityContentProps) {
  const { city } = props.data;

  return (
    <>
      <SitemapHero
        title={`Properties in ${city.name}`}
        description={`Browse ${city.total.toLocaleString("en-IN")} listings in ${city.name} by category, BHK, locality, project and developer.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Sitemap", href: SITEMAP_PATH },
          { label: city.name },
        ]}
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <SitemapCityBlocks {...props} />
      </div>
    </>
  );
}
