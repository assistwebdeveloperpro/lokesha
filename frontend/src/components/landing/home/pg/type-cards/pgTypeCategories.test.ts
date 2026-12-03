import { describe, expect, it } from "vitest";
import { buildSearchUrl } from "@/lib/property-search-url/buildSearchUrl";
import {
  buildPgCategoryCriteria,
  PG_FOOD_AVAILABLE_OPTIONS,
  PG_TYPE_CATEGORIES,
} from "./pgTypeCategories";

const findCategory = (id: string) => {
  const category = PG_TYPE_CATEGORIES.find((item) => item.id === id);
  if (!category) throw new Error(`Missing category ${id}`);
  return category;
};

describe("buildPgCategoryCriteria", () => {
  it("searches PGs for boys in the given city", () => {
    const criteria = buildPgCategoryCriteria(findCategory("for-boys"), "Ahmedabad");

    expect(criteria).toMatchObject({
      transaction: "property-for-rent",
      category: "pg-co-living",
      cityName: "Ahmedabad",
      genders: ["male"],
    });
    expect(criteria.more.foods).toEqual([]);
  });

  it("searches PGs for girls", () => {
    expect(buildPgCategoryCriteria(findCategory("for-girls")).genders).toEqual(["female"]);
  });

  it("searches PGs that serve any food", () => {
    const criteria = buildPgCategoryCriteria(findCategory("food-available"));

    expect(criteria.genders).toEqual([]);
    expect(criteria.more.foods).toEqual(PG_FOOD_AVAILABLE_OPTIONS);
    expect(PG_FOOD_AVAILABLE_OPTIONS).not.toContain("not-available");
  });

  it("builds a PG search url for every category", () => {
    for (const category of PG_TYPE_CATEGORIES) {
      expect(buildSearchUrl(buildPgCategoryCriteria(category, "Pune"))).toContain("/properties/pg-in-pune");
    }
  });
});
