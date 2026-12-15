import { xmlResponse } from "@/lib/sitemap/buildSitemapXml";
import { buildSitemapFile } from "@/lib/sitemap/sitemapFiles";

export const dynamic = "force-dynamic";

type SitemapFileContext = {
  params: Promise<{ file: string }>;
};

export async function GET(_request: Request, { params }: SitemapFileContext) {
  const { file } = await params;

  try {
    const xml = await buildSitemapFile(file);
    return xml
      ? xmlResponse(xml)
      : new Response("Not found", { status: 404 });
  } catch (error) {
    console.error(`Sitemap file ${file} error:`, error);
    return new Response("Sitemap is temporarily unavailable", { status: 503 });
  }
}
