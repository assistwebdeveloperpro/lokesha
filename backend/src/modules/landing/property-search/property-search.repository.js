const { db } = require("../../../config/db");
const { whereNotExpired } = require("../../shared/subscription/utils/listing-expiry.util");
const c = require("./property-search.constants");
const {
  applySearchFilters,
  whereCity,
  normalizedSql,
  PRICE_MIN_SQL,
  PRICE_MAX_SQL,
  PROJECT_NAME_SQL,
  BUILDER_NAME_SQL,
} = require("./property-search.filters");

const GROUP_KEY = "coalesce(p.listing_group_id, p.builder_project_id, p.id)";

const ORDER_BY = {
  recent: "max(coalesce(p.published_at, p.created_at)) desc",
  "price-asc": `min(${PRICE_MIN_SQL}) asc nulls last`,
  "price-desc": `max(${PRICE_MAX_SQL}) desc nulls last`,
};

const FLOORED_CARD_COLUMNS = {
  carpetArea: "t.carpet_area",
  areaUnit: "t.carpet_area_unit",
  totalFloors: "t.total_floors",
  floorNumber: "t.floor_number",
  furnishingStatus: "t.furnishing_status",
  ageOfConstruction: "t.age_of_construction",
};

const LAND_CARD_COLUMNS = {
  propertyTransaction: "t.property_transaction",
  roadFacing: "t.road_facing",
  openSides: "t.open_sides",
  cornerPlot: "t.corner_plot",
  boundaryWallMade: "t.boundary_wall_made",
  anyConstruction: "t.any_construction",
};

const CARD_TYPE_COLUMNS = {
  residential: { ...FLOORED_CARD_COLUMNS, bedrooms: "t.bedrooms", propertyTransaction: "t.property_transaction" },
  pg: {
    ...FLOORED_CARD_COLUMNS,
    bedrooms: "t.bedrooms",
    pgName: "t.pg_name",
    pgGender: "t.pg_gender",
    foodChargeType: "t.food_charge_type",
    pgPresentIn: "t.pg_present_in",
    managedBy: "t.managed_by",
    operatingSinceYear: "t.operating_since_year",
  },
  commercial: {
    ...FLOORED_CARD_COLUMNS,
    propertyTransaction: "t.property_transaction",
    washrooms: "t.washrooms",
    carParkingCount: "t.car_parking_count",
  },
  plot: LAND_CARD_COLUMNS,
  land: LAND_CARD_COLUMNS,
};

const projectPromotionSql = (table) =>
  `exists (select 1 from ${table} x where x.builder_project_id = p.builder_project_id)`;

// Landing sections a listing can be pinned in, as one flag per section
const PROMOTION_FLAG_SQL = {
  is_limelight: projectPromotionSql("limelight_projects"),
  is_featured: `(${projectPromotionSql("featured_projects")} or exists (select 1 from featured_properties x where x.property_id = p.id))`,
  is_iconic: projectPromotionSql("iconic_projects"),
  is_popular: projectPromotionSql("popular_projects"),
};

const firstOfGroup =(column, alias) => db.raw(`(array_agg(${column} order by p.listing_number))[1] as ${alias}`);

// Every column a category spanning several types can filter or show, with its sql type
const UNION_COLUMN_TYPES = {
  furnishing_status: "text",
  carpet_area: "numeric",
  carpet_area_unit: "text",
  bedrooms: "smallint",
  balconies: "smallint",
  bathrooms: "smallint",
  lifts: "smallint",
  cabins: "smallint",
  washrooms: "smallint",
  total_floors: "smallint",
  floor_number: "smallint",
  age_of_construction: "text",
  property_transaction: "text",
  car_parking_count: "smallint",
  open_sides: "smallint",
  penthouse_type: "text",
  road_facing: "text",
  managed_by: "text",
  club_membership: "boolean",
  has_pantry: "boolean",
  has_cafeteria: "boolean",
  is_corner_shop: "boolean",
  any_construction: "boolean",
  boundary_wall_made: "boolean",
  corner_plot: "boolean",
};

const PLOT_LAND_UNION_COLUMNS = [
  "property_transaction",
  "any_construction",
  "boundary_wall_made",
  "corner_plot",
  "road_facing",
  "open_sides",
  "managed_by",
];

// Columns each type table owns; the rest are null in the union. Plots and lands are measured in sq-ft
const UNION_TABLE_COLUMNS = {
  residential: {
    columns: [
      "furnishing_status", "carpet_area", "carpet_area_unit", "bedrooms", "balconies", "bathrooms", "lifts",
      "total_floors", "floor_number", "age_of_construction", "property_transaction", "car_parking_count",
      "open_sides", "penthouse_type", "club_membership",
    ],
  },
  commercial: {
    columns: [
      "furnishing_status", "carpet_area", "carpet_area_unit", "bedrooms", "balconies", "bathrooms", "cabins",
      "washrooms", "total_floors", "floor_number", "age_of_construction", "property_transaction",
      "car_parking_count", "open_sides", "road_facing", "managed_by", "club_membership", "has_pantry",
      "has_cafeteria", "is_corner_shop",
    ],
  },
  plot: { columns: [...PLOT_LAND_UNION_COLUMNS, "club_membership"], defaults: { carpet_area_unit: "'sq-ft'" } },
  land: { columns: PLOT_LAND_UNION_COLUMNS, defaults: { carpet_area_unit: "'sq-ft'" } },
};

function unionSelect(type) {
  const { columns, defaults = {} } = UNION_TABLE_COLUMNS[type];
  const expressions = Object.entries(UNION_COLUMN_TYPES).map(([column, sqlType]) => {
    const source = columns.includes(column) ? column : (defaults[column] ?? "null");
    return `${source}::${sqlType} as ${column}`;
  });

  return `select property_id, ${expressions.join(", ")} from ${c.TYPE_TABLES[type]}`;
}

// A category spanning several types reads them as one table of the shared columns
const unionTable = (types) => db.raw(`(${types.map(unionSelect).join(" union all ")}) as t`);

// dbTypes is one type or the list of types a category covers
function baseQuery(dbTypes) {
  const types = [].concat(dbTypes);
  const typeTable = types.length > 1 ? unionTable(types) : `${c.TYPE_TABLES[types[0]]} as t`;

  return db("properties as p")
    .join(typeTable, "t.property_id", "p.id")
    .join("property_sub_types as st", "st.id", "p.property_sub_type_id")
    .leftJoin("builder_projects as bp", "bp.id", "p.builder_project_id")
    .leftJoin("builder_listing_details as bld", "bld.property_id", "p.id")
    .leftJoin("property_owner_contacts as poc", "poc.property_id", "p.id")
    .leftJoin("users as u", "u.id", "p.user_id")
    .leftJoin("admins as a", "a.id", "p.admin_id");
}

function filteredQuery(filters, { excludeLocalities = [], excludeIds = [] } = {}) {
  const query = applySearchFilters(baseQuery(c.CATEGORY_DB_TYPES[filters.category]), filters);

  if (excludeLocalities.length) {
    query.whereRaw(
      `${normalizedSql("p.locality")} not in (${excludeLocalities.map(() => "?").join(", ")})`,
      excludeLocalities
    );
  }
  if (excludeIds.length) query.whereNotIn("p.id", excludeIds);
  return query;
}


// One row per posted property; every sub type of a group is folded into its row
function selectCards(query, dbType) {
  const typeColumns = Object.assign({}, ...[].concat(dbType).map((type) => CARD_TYPE_COLUMNS[type]));
  const areaSql = typeColumns.carpetArea ? `coalesce(${typeColumns.carpetArea}, p.area_sqft)` : "p.area_sqft";

  return query
    .groupByRaw(GROUP_KEY)
    .select(
      firstOfGroup("p.id", "id"),
      firstOfGroup(GROUP_KEY, "group_id"),
      firstOfGroup("p.listing_number", "listing_number"),
      firstOfGroup("p.title", "title"),
      firstOfGroup("p.listing_type", "listing_type"),
      firstOfGroup("p.property_type", "property_type"),
      firstOfGroup("p.locality", "locality"),
      firstOfGroup("p.city", "city"),
      firstOfGroup("p.construction_status", "construction_status"),
      firstOfGroup("p.possession_date", "possession_date"),
      firstOfGroup("p.project_name", "society_name"),
      firstOfGroup("st.slug", "sub_type_slug"),
      firstOfGroup("st.name", "sub_type_name"),
      firstOfGroup(c.POSTED_BY_SQL, "posted_by"),
      firstOfGroup("p.listed_by", "listed_by"),
      firstOfGroup("p.is_zero_brokerage", "is_zero_brokerage"),
      firstOfGroup("poc.full_name", "owner_contact_name"),
      firstOfGroup("u.name", "poster_name"),
      firstOfGroup("a.name", "admin_name"),
      firstOfGroup("p.builder_project_id", "builder_project_id"),
      firstOfGroup("bp.project_name", "project_name"),
      firstOfGroup("bp.developer_name", "developer_name"),
      firstOfGroup("bp.total_units", "total_units"),
      firstOfGroup("bp.launch_date", "launch_date"),
      firstOfGroup("coalesce(bp.rera_link, '')", "rera_link"),
      firstOfGroup(typeColumns.areaUnit ?? "'sq-ft'::text", "area_unit"),
      firstOfGroup(typeColumns.totalFloors ?? "null::smallint", "total_floors"),
      firstOfGroup(typeColumns.floorNumber ?? "null::smallint", "floor_number"),
      firstOfGroup(typeColumns.furnishingStatus ?? "null::text", "furnishing_status"),
      firstOfGroup(typeColumns.ageOfConstruction ?? "null::text", "age_of_construction"),
      firstOfGroup(typeColumns.propertyTransaction ?? "null::text", "property_transaction"),
      firstOfGroup(typeColumns.washrooms ?? "null::smallint", "washrooms"),
      firstOfGroup(typeColumns.carParkingCount ?? "null::smallint", "car_parking_count"),
      firstOfGroup(typeColumns.pgName ?? "null::text", "pg_name"),
      firstOfGroup(typeColumns.pgGender ?? "null::text", "pg_gender"),
      firstOfGroup(typeColumns.foodChargeType ?? "null::text", "food_charge_type"),
      firstOfGroup(typeColumns.pgPresentIn ?? "null::text", "pg_present_in"),
      firstOfGroup(typeColumns.managedBy ?? "null::text", "managed_by"),
      firstOfGroup(typeColumns.operatingSinceYear ?? "null::smallint", "operating_since_year"),
      firstOfGroup(typeColumns.roadFacing ?? "null::text", "road_facing"),
      firstOfGroup(typeColumns.openSides ?? "null::smallint", "open_sides"),
      firstOfGroup(typeColumns.cornerPlot ?? "null::boolean", "corner_plot"),
      firstOfGroup(typeColumns.boundaryWallMade ?? "null::boolean", "boundary_wall_made"),
      firstOfGroup(typeColumns.anyConstruction ?? "null::boolean", "any_construction"),
      db.raw("bool_or(bld.property_id is not null) as is_builder_post"),
      db.raw(`case
        when bool_or(bld.sample_house_availability = 'available') then 'available'
        when bool_or(bld.sample_house_availability = 'coming-soon') then 'coming-soon'
        when bool_or(bld.sample_house_availability = 'not-available') then 'not-available'
      end as sample_house_availability`),
      ...Object.entries(PROMOTION_FLAG_SQL).map(([flag, sql]) => db.raw(`bool_or(${sql}) as ${flag}`)),
      db.raw("array_agg(p.id order by p.listing_number) as member_ids"),
      db.raw("array_agg(distinct st.slug order by st.slug) as sub_type_slugs"),
      db.raw("array_agg(distinct st.name order by st.name) as sub_type_names"),
      db.raw(`min(${PRICE_MIN_SQL}) as price_min`),
      db.raw(`max(${PRICE_MAX_SQL}) as price_max`),
      db.raw(`min(${areaSql}) as area_min`),
      db.raw(`max(coalesce(bld.carpet_area_max, ${areaSql})) as area_max`),
      typeColumns.bedrooms
        ? db.raw(`array_remove(array_agg(distinct ${typeColumns.bedrooms}), null) as bedrooms`)
        : db.raw("'{}'::smallint[] as bedrooms")
    );
}

async function findListings(filters, { limit, offset, ...exclusions }) {
  const query = filteredQuery(filters, exclusions);

  return selectCards(query, c.CATEGORY_DB_TYPES[filters.category])
    .orderByRaw(ORDER_BY[filters.sort])
    .orderByRaw(`${GROUP_KEY} desc`)
    .limit(limit)
    .offset(offset);
}

// Listing count per locality, busiest first, leaving out the given localities
async function countListingsByLocality(filters, excludeLocalities) {
  const localitySql = normalizedSql("p.locality");
  const rows = await filteredQuery(filters, { excludeLocalities })
    .whereRaw("trim(coalesce(p.locality, '')) <> ''")
    .groupByRaw(localitySql)
    .select(
      db.raw("(array_agg(p.locality order by p.listing_number))[1] as name"),
      db.raw(`count(distinct ${GROUP_KEY}) as count`)
    )
    .orderByRaw(`count(distinct ${GROUP_KEY}) desc`)
    .orderByRaw("name asc");

  return rows.map(({ name, count }) => ({ name, count: Number(count) }));
}

// The card of the posted property a published row belongs to
async function findCard(property) {
  const groupId = property.listing_group_id ?? property.builder_project_id ?? property.id;
  const query = baseQuery(property.property_type).where("p.status", "published").whereRaw(`${GROUP_KEY} = ?`, [groupId]);
  whereNotExpired(query);

  return selectCards(query, property.property_type).first();
}

// Cards of the published groups that contain any of the given property ids
// dbType is one type or the list of types a category covers, e.g. plots and lands
async function findCardsByPropertyIds(propertyIds, dbType) {
  if (!propertyIds.length) return [];

  const groupIds = db("properties as g")
    .whereIn("g.id", propertyIds)
    .select(db.raw("coalesce(g.listing_group_id, g.builder_project_id, g.id)"));
  const query = baseQuery(dbType).where("p.status", "published").whereRaw(`${GROUP_KEY} in (?)`, [groupIds]);
  whereNotExpired(query);

  return selectCards(query, dbType);
}

// Cards of exactly the given rows whatever their status, e.g. properties no longer published
async function findCardsOfPropertyIds(propertyIds, dbType) {
  if (!propertyIds.length) return [];

  return selectCards(baseQuery(dbType).whereIn("p.id", propertyIds), dbType);
}

async function countListings(filters) {
  const [{ count }] = await filteredQuery(filters).select(db.raw(`count(distinct ${GROUP_KEY}) as count`));
  return Number(count);
}

// Photos, brochures, rera numbers and unit sizes of every member of the listed groups
async function findCardExtras(memberIds) {
  if (!memberIds.length) return { media: [], variants: [], reraRows: [] };

  const [media, variants, reraRows] = await Promise.all([
    // Photos live on one sub type of a posted property, so every published member of the group is read
    db("property_media as m")
      .join("properties as p", "p.id", "m.property_id")
      .where("p.status", "published")
      .whereRaw(
        `${GROUP_KEY} in (select coalesce(g.listing_group_id, g.builder_project_id, g.id) from properties g where g.id = any(?))`,
        [memberIds]
      )
      .andWhere((builder) => builder.where({ "m.media_type": "image" }).orWhere({ "m.category": "brochure" }))
      .select(db.raw(`${GROUP_KEY} as group_id`), "m.property_id", "m.category", "m.file_path")
      .orderBy("m.sort_order", "asc")
      .orderBy("m.created_at", "asc"),
    db("property_variants as v")
      .join("residential_property_variants as rv", "rv.variant_id", "v.id")
      .leftJoin("property_variant_charges as vc", "vc.variant_id", "v.id")
      .leftJoin("property_sub_types as vst", "vst.id", "v.property_sub_type_id")
      .join("properties as p", "p.id", "v.property_id")
      .where("p.status", "published")
      // Every published sub type of the group, so the configuration ignores the active filters
      .whereRaw(
        `${GROUP_KEY} in (select coalesce(g.listing_group_id, g.builder_project_id, g.id) from properties g where g.id = any(?))`,
        [memberIds]
      )
      .orderBy("v.property_id", "asc")
      .orderBy("v.sort_order", "asc")
      .select(
        db.raw(`${GROUP_KEY} as group_id`),
        "v.property_id",
        "v.custom_unit_type",
        "v.size",
        "v.size_max",
        "v.size_unit",
        "vst.name as unit_type",
        "rv.bhk",
        "rv.carpet_area",
        "rv.carpet_area_max",
        "rv.carpet_area_unit",
        "vc.car_parking_available",
        "vc.car_parking_count"
      ),
    db("property_sale_details")
      .whereIn("property_id", memberIds)
      .whereRaw("coalesce(rera_number, '') <> ''")
      .select("property_id"),
  ]);

  return { media, variants, reraRows };
}

// Published properties of one id, with the name of whoever listed it
async function findPublishedProperty(id) {
  const query = db("properties as p")
    .join("property_sub_types as st", "st.id", "p.property_sub_type_id")
    .leftJoin("users as u", "u.id", "p.user_id")
    .where({ "p.id": id, "p.status": "published" });

  return whereNotExpired(query).first(
      "p.*",
      "st.slug as sub_type_slug",
      "st.name as sub_type_name",
      "u.name as poster_name",
      "u.agency_name as poster_agency",
      "u.company_name as poster_company"
    );
}

async function findPublishedIdByListingNumber(listingNumber) {
  const query = db("properties as p").where({ "p.listing_number": listingNumber, "p.status": "published" });
  const row = await whereNotExpired(query).first("p.id");
  return row?.id ?? null;
}

// Published projects of the same developer, split by how far they are
async function countDeveloperProjects(project) {
  const owner = project.user_id ? { "bp.user_id": project.user_id } : { "bp.admin_id": project.admin_id };
  const [row] = await db("builder_projects as bp")
    .where(owner)
    .whereExists(db("properties as p").whereRaw("p.builder_project_id = bp.id").where("p.status", "published"))
    .select(
      db.raw("count(*) as total"),
      db.raw("count(*) filter (where bp.project_type in ('new-launch', 'under-construction')) as ongoing"),
      db.raw("count(*) filter (where bp.project_type in ('ready', 'completed')) as completed")
    );

  return { totalProjects: Number(row.total), ongoingProjects: Number(row.ongoing), completedProjects: Number(row.completed) };
}

const escapeLike = (value) => value.replace(/[\\%_]/g, "\\$&");

// Distinct published names matching the text, prefix matches first
async function findSuggestedNames(nameSql, { text, city, limit }) {
  const pattern = `%${escapeLike(text)}%`;
  const query = db("properties as p")
    .leftJoin("builder_projects as bp", "bp.id", "p.builder_project_id")
    .where("p.status", "published")
    .whereRaw(`${nameSql} ilike ?`, [pattern])
    .select(db.raw(`${nameSql} as name`))
    .groupByRaw(nameSql)
    .orderByRaw(`strpos(lower(${nameSql}), lower(?)) asc, ${nameSql} asc`, [text])
    .limit(limit);

  if (city) whereCity(query, city);

  const rows = await query;
  return rows.map(({ name }) => name);
}

const findSuggestedProjects = (options) => findSuggestedNames(PROJECT_NAME_SQL, options);
const findSuggestedBuilders = (options) => findSuggestedNames(BUILDER_NAME_SQL, options);

async function findAmenityNames(keys) {
  if (!keys.length) return [];
  return db("amenities").whereIn("amenity_key", keys).select("kind", "amenity_key", "name", "image_path");
}

module.exports = {
  findListings,
  findCard,
  findCardsByPropertyIds,
  findCardsOfPropertyIds,
  countListings,
  countListingsByLocality,
  findCardExtras,
  findPublishedProperty,
  findPublishedIdByListingNumber,
  findAmenityNames,
  countDeveloperProjects,
  findSuggestedProjects,
  findSuggestedBuilders,
};