const { listQuerySchema } = require("./top-localities.validation");

describe("top localities query", () => {
  it("reads a PG gender and a comma separated food list", () => {
    const { value, error } = listQuerySchema.validate({
      category: "pg-co-living",
      listingType: "rent-lease",
      gender: "Male",
      foods: "breakfast, Lunch,veg,veg",
    });

    expect(error).toBeUndefined();
    expect(value.gender).toBe("male");
    expect(value.foods).toEqual(["breakfast", "lunch", "veg"]);
  });

  it("treats an empty food list as no food filter", () => {
    const { value, error } = listQuerySchema.validate({ foods: "" });

    expect(error).toBeUndefined();
    expect(value.foods).toBeUndefined();
  });

  it("rejects an unknown gender", () => {
    const { error } = listQuerySchema.validate({ gender: "other" });

    expect(error).toBeDefined();
  });
});
