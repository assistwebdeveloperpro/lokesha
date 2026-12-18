// A pg client without a connection: queries are captured and answered with canned rows, so no database is needed
jest.mock("../../../../config/db", () => ({ db: require("knex")({ client: "pg" }) }));

const { db } = require("../../../../config/db");
const repository = require("./listing-email.repository");

const GROUP_KEY = "coalesce(p.listing_group_id::text, p.builder_project_id::text, p.id::text)";

let queries;
let nextRows;

beforeAll(() => {
  db.client.acquireConnection = async () => ({});
  db.client.releaseConnection = async () => {};
  db.client._query = async (connection, query) => {
    queries.push({ sql: query.sql, bindings: query.bindings });
    query.response = { command: "SELECT", rows: nextRows, rowCount: nextRows.length, fields: [] };
    return query;
  };
});

beforeEach(() => {
  queries = [];
  nextRows = [];
});

afterAll(() => db.destroy());

describe("findListingForEmail", () => {
  it("joins the owner and the admin account and selects only what the email needs", async () => {
    nextRows = [{ id: "p1", title: "Flat" }];

    expect(await repository.findListingForEmail("p1")).toEqual({ id: "p1", title: "Flat" });

    const { sql, bindings } = queries[0];
    expect(sql).toContain('left join "users" as "u" on "u"."id" = "p"."user_id"');
    expect(sql).toContain('left join "admins" as "a" on "a"."id" = "p"."admin_id"');
    expect(sql).toContain('"u"."email" as "user_email"');
    expect(sql).toContain('"a"."email" as "admin_email"');
    expect(sql).toContain('"p"."listed_by"');
    expect(sql).toContain('"p"."listing_number"');
    expect(bindings).toContain("p1");
  });

  it("returns undefined when the property does not exist", async () => {
    expect(await repository.findListingForEmail("missing")).toBeUndefined();
  });
});

describe("findLastRejectionReason", () => {
  it("reads the newest rejected history row of the property", async () => {
    nextRows = [{ reason: "Photos are not clear" }];

    expect(await repository.findLastRejectionReason("p1")).toBe("Photos are not clear");

    const { sql, bindings } = queries[0];
    expect(sql).toContain('from "property_status_history"');
    expect(sql).toContain('order by "created_at" desc');
    expect(bindings).toEqual(expect.arrayContaining(["p1", "rejected"]));
  });

  it("returns null when there is no rejection or no reason", async () => {
    expect(await repository.findLastRejectionReason("p1")).toBeNull();

    nextRows = [{ reason: null }];
    expect(await repository.findLastRejectionReason("p1")).toBeNull();
  });
});

describe("findPublishedMemberIds", () => {
  it("lists published member properties of the projects in listing order", async () => {
    nextRows = [{ id: "m1" }, { id: "m2" }];

    expect(await repository.findPublishedMemberIds(["bp1", "bp2"])).toEqual(["m1", "m2"]);

    const { sql, bindings } = queries[0];
    expect(sql).toContain('"builder_project_id" in ($1, $2)');
    expect(sql).toContain('"status" = $3');
    expect(sql).toContain('order by "listing_number" asc');
    expect(bindings).toEqual(["bp1", "bp2", "published"]);
  });
});

describe("findDraftsPendingDetails", () => {
  it("picks one oldest draft per post that is old enough and not yet notified", async () => {
    const cutoff = new Date("2026-12-19T10:00:00.000Z");
    nextRows = [{ id: "p1" }];

    expect(await repository.findDraftsPendingDetails(cutoff, 50)).toEqual([{ id: "p1" }]);

    const { sql, bindings } = queries[0];
    expect(sql).toContain(`select distinct on (${GROUP_KEY})`);
    expect(sql).toContain('"p"."details_pending_notified_at" is null');
    expect(sql).toContain('"p"."created_at" <= $');
    expect(sql).toContain(`order by ${GROUP_KEY}, p.listing_number asc`);
    expect(sql).toContain("limit $");
    expect(bindings).toEqual(expect.arrayContaining(["draft", cutoff, 50]));
  });
});

describe("markDetailsPendingNotified", () => {
  const update = async (draft) => {
    await repository.markDetailsPendingNotified(draft);
    return queries[0];
  };

  it("marks every sub type of a listing group", async () => {
    const { sql, bindings } = await update({ id: "p1", listing_group_id: "g1", builder_project_id: null });

    expect(sql).toContain('update "properties" set "details_pending_notified_at" = CURRENT_TIMESTAMP');
    expect(sql).toContain('"listing_group_id" = $');
    expect(sql).toContain('"details_pending_notified_at" is null');
    expect(bindings).toContain("g1");
  });

  it("marks every member of a builder project", async () => {
    const { sql, bindings } = await update({ id: "p1", listing_group_id: null, builder_project_id: "bp1" });

    expect(sql).toContain('"builder_project_id" = $');
    expect(bindings).toContain("bp1");
  });

  it("marks only the property itself when it has no group", async () => {
    const { sql, bindings } = await update({ id: "p1", listing_group_id: null, builder_project_id: null });

    expect(sql).toContain('"id" = $');
    expect(sql).not.toContain("listing_group_id");
    expect(bindings).toContain("p1");
  });
});
