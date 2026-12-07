import { buildLandingUrl } from "@/lib/property-search-url/buildLandingUrl";
import type { LandingSelection } from "@/lib/property-search-url/parseLandingUrl";
import { buildSiteUrl } from "@/lib/siteUrl";
import { getLandingCopy } from "./landingMetadata";

const upsertTag = (selector: string, create: () => HTMLElement) => {
  let element = document.head.querySelector<HTMLElement>(selector);
  if (!element) {
    element = create();
    document.head.appendChild(element);
  }
  return element;
};

const setMeta = (attr: "name" | "property", key: string, content: string) => {
  upsertTag(`meta[${attr}="${key}"]`, () => {
    const meta = document.createElement("meta");
    meta.setAttribute(attr, key);
    return meta;
  }).setAttribute("content", content);
};

// The hero swaps the url client side, so the head has to follow the filters
export function applyLandingDocumentMetadata(selection: LandingSelection) {
  const { title, description } = getLandingCopy(selection);
  const url = buildSiteUrl(buildLandingUrl(selection));

  document.title = title;
  setMeta("name", "description", description);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:url", url);
  setMeta("name", "twitter:title", title);
  setMeta("name", "twitter:description", description);

  upsertTag('link[rel="canonical"]', () => {
    const link = document.createElement("link");
    link.rel = "canonical";
    return link;
  }).setAttribute("href", url);
}
