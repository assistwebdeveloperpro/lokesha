import type { Metadata } from "next";
import { cookies } from "next/headers";
import { HomePageContent } from "@/components/landing/home/HomePageContent";
import { CITY_COOKIE_KEY } from "@/components/shared/layout/city-selector/citySelector.shared";
import { LANDING_KNOWN_CITIES } from "@/lib/property-search-url/landingKnownCities";
import { buildHomeMetadata } from "@/lib/seo/landingMetadata";

// The homepage url has no city, so the city cookie is the server side source
export async function generateMetadata(): Promise<Metadata> {
  const city = (await cookies()).get(CITY_COOKIE_KEY)?.value.toLowerCase();
  // Only known cities are accepted, so a tampered cookie never reaches the title
  const knownCity = LANDING_KNOWN_CITIES.find(
    (candidate) => candidate.toLowerCase() === city,
  );

  return buildHomeMetadata(knownCity);
}

export default function Home() {
  return <HomePageContent />;
}
