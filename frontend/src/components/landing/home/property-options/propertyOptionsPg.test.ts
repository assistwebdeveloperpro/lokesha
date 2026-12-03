import { describe, expect, it } from "vitest";
import { buildPgOptionsColumns } from "./propertyOptionsContent";

const localities = { boysWithFood: [{ locality: "Bopal", propertyCount: 3 }], girlsWithFood: [] };

describe("buildPgOptionsColumns", () => {
  const [searches, boys, girls] = buildPgOptionsColumns("Gandhinagar", localities);

  it("lists the five popular PG searches of the city", () => {
    expect(searches.options.map(({ label }) => label)).toEqual([
      "Boys PG in Gandhinagar",
      "Girls PG in Gandhinagar",
      "Boys PG in Gandhinagar with Food",
      "Girls PG in Gandhinagar with Food",
      "Student PG Accommodation in Gandhinagar",
    ]);
  });

  it("links every popular search to the PG search of the city", () => {
    for (const { href } of searches.options) {
      expect(href).toContain("/properties/pg-in-gandhinagar");
    }
    expect(searches.options[0].href).toContain("gender=male");
    expect(searches.options[3].href).toContain("food=");
    expect(searches.options[4].href).toContain("tenant-preference=student");
  });

  it("builds the boys locality column from the boys with food localities", () => {
    expect(boys.options).toHaveLength(1);
    expect(boys.options[0].label).toBe("Boys PG in Bopal with Food");
    expect(boys.options[0].href).toContain("locality=bopal");
    expect(boys.options[0].href).toContain("gender=male");
  });

  it("leaves the girls column empty when no locality offers food", () => {
    expect(girls.options).toEqual([]);
  });

  it("names India when no city is selected", () => {
    const [allIndia] = buildPgOptionsColumns("All India", localities);

    expect(allIndia.options[0].label).toBe("Boys PG in India");
  });
});
