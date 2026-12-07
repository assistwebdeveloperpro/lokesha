import type { MetadataRoute } from "next";
import { IS_PRODUCTION, SITE_URL } from "@/lib/siteUrl";

export default function robots(): MetadataRoute.Robots {
  if (!IS_PRODUCTION) return { rules: { userAgent: "*", disallow: "/" } };

  return { rules: { userAgent: "*", allow: "/" }, host: SITE_URL };
}
