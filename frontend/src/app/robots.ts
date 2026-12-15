import type { MetadataRoute } from "next";
import { IS_PRODUCTION, SITE_URL } from "@/lib/siteUrl";
import { SITEMAP_INDEX_PATH } from "@/lib/sitemap/sitemapFiles";

const PRIVATE_PATHS = ["/backend/", "/user/", "/login", "/signup", "/api/"];

export default function robots(): MetadataRoute.Robots {
  if (!IS_PRODUCTION) return { rules: { userAgent: "*", disallow: "/" } };

  return {
    rules: { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS },
    sitemap: `${SITE_URL}${SITEMAP_INDEX_PATH}`,
    host: SITE_URL,
  };
}
