import { describe, expect, it } from "vitest";
import { normalizeSearchCriteria } from "@/lib/property-search-url/normalizeSearchCriteria";
import type { PropertySearchCriteria } from "@/lib/property-search-url/searchUrl.types";
import { resolveTopLocalitiesScope } from "./topLocalitiesScope";
import { buildLocalitySearchUrl } from "./topLocalitiesUrl";

const pgCriteria = normalizeSearchCriteria({
  transaction: "property-for-rent",
  category: "pg-co-living",
  cityName: "Pune",
  page: 1,
} as PropertySearchCriteria);

describe("top localities for PG", () => {
  it("counts PG localities on rent", () => {
    expect(resolveTopLocalitiesScope(pgCriteria)).toEqual({ category: "pg-co-living", listingType: "rent-lease" });
  });

  it("opens the PG search of the clicked locality", () => {
    const scope = resolveTopLocalitiesScope(pgCriteria);
    const url = buildLocalitySearchUrl("Baner", "Pune", scope ?? undefined);

    expect(url).toContain("/properties/pg-in-pune");
    expect(url).toBe("/properties/pg-in-pune?locality=baner");
  });
});
