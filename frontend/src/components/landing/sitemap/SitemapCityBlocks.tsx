import { buildSectionSitemapPath } from "@/lib/sitemap/sitemapData";
import {
  SITEMAP_GROUPS,
  findSectionPlacement,
  type SitemapDeal,
} from "@/lib/sitemap/sitemapGroups";
import {
  SITEMAP_SECTION_KEYS,
  type SitemapLink,
} from "@/lib/sitemap/sitemapLinks";
import { buildCitySections } from "@/lib/sitemap/sitemapSections";
import type { CitySitemapData } from "./loadSitemap";
import { SitemapLinkBlock } from "./SitemapLinkBlock";
import { SitemapLinkCard } from "./SitemapLinkCard";
import { SitemapSectionHeading } from "./SitemapSectionHeading";

type SitemapListBlock = {
  id: string;
  title: string;
  listTitle?: string;
  links: SitemapLink[];
  total?: number;
};

type SitemapCityBlocksProps = {
  data: CitySitemapData;
  propertyLinks: SitemapLink[];
  propertyTotal: number;
  deal?: SitemapDeal;
};

const LIST_SECTION_KEYS: string[] = [
  SITEMAP_SECTION_KEYS.projects,
  SITEMAP_SECTION_KEYS.developers,
];

const flattenLinks = (groups: { links: SitemapLink[] }[]) =>
  groups.flatMap((group) => group.links);

export function SitemapCityBlocks({
  data,
  propertyLinks,
  propertyTotal,
  deal,
}: SitemapCityBlocksProps) {
  const { city } = data;
  const sections = buildCitySections(data);

  const groups = SITEMAP_GROUPS.map((group) => ({
    ...group,
    sections: sections
      .filter((section) => {
        const placement = findSectionPlacement(section.key);
        return (
          placement?.group === group.key && (!deal || placement.deal === deal)
        );
      })
      .map((section) => ({ ...section, links: flattenLinks(section.groups) }))
      .filter((section) => section.links.length > 0),
  })).filter((group) => group.sections.length > 0);

  const listBlocks: SitemapListBlock[] = [
    ...sections
      .filter((section) => LIST_SECTION_KEYS.includes(section.key))
      .map((section) => ({
        id: section.key,
        title: section.title,
        listTitle: section.listTitle,
        links: flattenLinks(section.groups),
      })),
    {
      id: SITEMAP_SECTION_KEYS.properties,
      title: `Properties in ${city.name}`,
      links: propertyLinks,
      total: propertyTotal,
    },
  ].filter((block) => block.links.length > 0);

  const anchors = [
    ...groups.map(({ key, title }) => ({ id: key, title })),
    ...listBlocks.map(({ id, title }) => ({ id, title })),
  ];

  return (
    <>
      <nav aria-label="Sections" className="flex flex-wrap gap-2">
        {anchors.map((anchor) => (
          <a
            key={anchor.id}
            href={`#${anchor.id}`}
            className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-sky-300 hover:text-sky-700"
          >
            {anchor.title}
          </a>
        ))}
      </nav>

      {groups.map((group) => (
        <section
          key={group.key}
          id={group.key}
          aria-labelledby={`${group.key}-heading`}
          className="scroll-mt-28"
        >
          <SitemapSectionHeading
            id={`${group.key}-heading`}
            title={`${group.title} in ${city.name}`}
          />
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.sections.map((section) => (
              <SitemapLinkCard
                key={section.key}
                id={section.key}
                title={section.title}
                links={section.links}
                viewAllHref={buildSectionSitemapPath(city.slug, section.key)}
                viewAllLabel={`View all ${section.listTitle ?? section.title}`}
              />
            ))}
          </div>
        </section>
      ))}

      {listBlocks.map((block) => (
        <SitemapLinkBlock
          key={block.id}
          id={block.id}
          title={block.title}
          links={block.links}
          total={block.total}
          viewAllHref={buildSectionSitemapPath(city.slug, block.id)}
          viewAllLabel={`View all ${block.listTitle ?? block.title}`}
        />
      ))}
    </>
  );
}
