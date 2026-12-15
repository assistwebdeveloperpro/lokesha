import {
  buildSegmentHref,
  type SitemapCity,
  type SitemapLocality,
} from "./sitemapData";
import { SITEMAP_SECTION_KEYS, type SitemapLink } from "./sitemapLinks";
import {
  RESIDENTIAL_BLOCKS,
  buildCityBedroomLinks,
  type ResidentialBlockLinks,
} from "./sitemapResidential";
import { SITEMAP_SEGMENTS, type SitemapSegment } from "./sitemapSegments";

export type SitemapLinkGroup = {
  title?: string;
  filterLabel?: string;
  links: SitemapLink[];
};

export type SitemapSection = {
  key: string;
  title: string;
  // Title and link text for the full list page, when it differs from the title
  listTitle?: string;
  groups: SitemapLinkGroup[];
};

export type CitySectionSource = {
  city: SitemapCity;
  localitiesBySegment: Record<string, SitemapLocality[]>;
  residentialBlocks: Record<string, ResidentialBlockLinks>;
  projects: SitemapLink[];
  developers: SitemapLink[];
};

// Links shown per block on the city page; the section page lists them all
export const SITEMAP_SAMPLE_SIZE = 12;

// Flat, bungalow and ready to move blocks: city, then each BHK, then every locality
function buildResidentialSections(source: CitySectionSource): SitemapSection[] {
  const { city, residentialBlocks } = source;

  return RESIDENTIAL_BLOCKS.flatMap((block) => {
    const links = residentialBlocks[block.key];
    if (!links) return [];

    return {
      key: block.key,
      title: `${block.title} in ${city.name}`,
      listTitle: `${block.title} in ${city.name} Localities`,
      groups: [
        {
          filterLabel: "All",
          links: [
            links.cityLink,
            ...buildCityBedroomLinks(block, city.name, links),
            ...links.localityLinks,
          ],
        },
        ...links.bedroomGroups.map(({ bedrooms, links: group }) => ({
          title: `${bedrooms} BHK ${block.noun} in ${city.name}`,
          filterLabel: `${bedrooms} BHK`,
          links: group,
        })),
      ],
    };
  });
}

// Whole category: city landing page, then every locality
function buildSegmentSection(
  source: CitySectionSource,
  segment: SitemapSegment,
): SitemapSection {
  const { city, localitiesBySegment } = source;

  return {
    key: segment.key,
    title: `${segment.label} in ${city.name}`,
    listTitle: `${segment.label} in ${city.name} Localities`,
    groups: [
      {
        links: [
          {
            label: `${segment.label} in ${city.name}`,
            href: buildSegmentHref(segment, city.name),
            count: city.counts[segment.key],
          },
          ...(localitiesBySegment[segment.key] ?? []).map((locality) => ({
            label: `${segment.label} in ${locality.name}`,
            href: locality.href,
            count: locality.count,
          })),
        ],
      },
    ],
  };
}

export const buildProjectsSection = (
  source: CitySectionSource,
): SitemapSection => ({
  key: SITEMAP_SECTION_KEYS.projects,
  title: `Projects in ${source.city.name}`,
  groups: [{ links: source.projects }],
});

export const buildDevelopersSection = (
  source: CitySectionSource,
): SitemapSection => ({
  key: SITEMAP_SECTION_KEYS.developers,
  title: `Developers in ${source.city.name}`,
  groups: [{ links: source.developers }],
});

// Every section built from city data; property pages are paged and loaded on their own
export function buildCitySections(source: CitySectionSource): SitemapSection[] {
  const segmentSections = SITEMAP_SEGMENTS.filter(
    (segment) => source.city.counts[segment.key],
  ).map((segment) => buildSegmentSection(source, segment));

  return [
    ...buildResidentialSections(source),
    ...segmentSections,
    buildProjectsSection(source),
    buildDevelopersSection(source),
  ];
}

export const findCitySection = (source: CitySectionSource, key: string) =>
  buildCitySections(source).find((section) => section.key === key);
