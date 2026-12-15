import { describe, expect, it } from "vitest";
import { buildSitemapIndexXml, buildUrlSetXml } from "./buildSitemapXml";

describe("buildUrlSetXml", () => {
  it("escapes query strings so the xml stays valid", () => {
    const xml = buildUrlSetXml([
      { path: "/properties/buy-flats-in-ahmedabad?locality=bopal&page=2" },
    ]);

    expect(xml).toContain("locality=bopal&amp;page=2</loc>");
    expect(xml).not.toContain("bopal&page");
  });

  it("writes only the optional tags that are given", () => {
    const xml = buildUrlSetXml([
      { path: "/about-us", changeFrequency: "monthly", priority: 0.5 },
      { path: "/p_detail/abc", lastModified: "2026-12-01T00:00:00.000Z" },
    ]);

    expect(xml).toContain("<changefreq>monthly</changefreq><priority>0.5</priority>");
    expect(xml).toContain("<lastmod>2026-12-01T00:00:00.000Z</lastmod>");
    expect(xml.match(/<lastmod>/g)).toHaveLength(1);
  });
});

describe("buildSitemapIndexXml", () => {
  it("lists every sitemap file", () => {
    const xml = buildSitemapIndexXml([
      { path: "/sitemaps/pages.xml" },
      { path: "/sitemaps/listings-1.xml" },
    ]);

    expect(xml).toContain("<sitemapindex");
    expect(xml.match(/<sitemap>/g)).toHaveLength(2);
    expect(xml).toContain("/sitemaps/listings-1.xml</loc>");
  });
});
