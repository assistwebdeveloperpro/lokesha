import { NextResponse } from "next/server";
import sharp from "sharp";
import { loadPropertyDetailsByShortCode } from "@/components/landing/property-details/loadPropertyDetails";
import { PROPERTY_FALLBACK_IMAGE_PATH } from "@/lib/seo/pageMetadata";
import { buildSiteUrl } from "@/lib/siteUrl";
import { getAssetUrl } from "@/services/apiClient";

const OG_WIDTH = 1200;
const OG_HEIGHT = 630;
const CACHE_CONTROL = "public, max-age=3600, s-maxage=86400";

type OgImageRouteProps = {
  params: Promise<{ code: string }>;
};

const redirectToFallback = () =>
  NextResponse.redirect(buildSiteUrl(PROPERTY_FALLBACK_IMAGE_PATH), 302);

// Crawlers cannot decode AVIF or WebP uploads, so previews are always JPEG
export async function GET(_request: Request, { params }: OgImageRouteProps) {
  const { code } = await params;

  try {
    const details = await loadPropertyDetailsByShortCode(code);
    const source = details?.images[0] ?? details?.listing.imageUrl;
    if (!source) return redirectToFallback();

    const response = await fetch(getAssetUrl(source), { cache: "no-store" });
    if (!response.ok) return redirectToFallback();

    const jpeg = await sharp(Buffer.from(await response.arrayBuffer()))
      .rotate()
      .resize(OG_WIDTH, OG_HEIGHT, { fit: "cover" })
      .jpeg({ quality: 80, mozjpeg: true })
      .toBuffer();

    return new NextResponse(new Uint8Array(jpeg), {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": CACHE_CONTROL,
      },
    });
  } catch {
    return redirectToFallback();
  }
}
