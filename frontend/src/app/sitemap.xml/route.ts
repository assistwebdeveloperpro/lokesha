import { xmlResponse } from "@/lib/sitemap/buildSitemapXml";
import { buildSitemapIndex } from "@/lib/sitemap/sitemapFiles";

// Built per request; the backend may be unreachable while the site is being built
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return xmlResponse(await buildSitemapIndex());
  } catch (error) {
    console.error("Sitemap index error:", error);
    return new Response("Sitemap is temporarily unavailable", { status: 503 });
  }
}
