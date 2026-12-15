const repository = require("./sitemap.repository");
const { encodeShortCode } = require("../../shared/property/utils/property-short-code.util");

// Rows of the same place and property type/listing type are already distinct, so counts just add up
const toCountItem = (row) => ({
  city: row.city,
  propertyType: row.property_type,
  listingType: row.listing_type,
  propertyCount: Number(row.property_count),
});

async function listCities() {
  const rows = await repository.findCityCounts();
  return { items: rows.map(toCountItem) };
}

async function listLocalities(filters) {
  const rows = await repository.findLocalityCounts(filters);
  return { items: rows.map((row) => ({ ...toCountItem(row), locality: row.locality })) };
}

async function listResidential(filters) {
  const rows = await repository.findResidentialCounts(filters);
  return {
    items: rows.map((row) => ({
      locality: row.locality,
      listingType: row.listing_type,
      subType: row.sub_type,
      constructionStatus: row.construction_status,
      bedrooms: row.bedrooms === null ? null : Number(row.bedrooms),
      propertyCount: Number(row.property_count),
    })),
  };
}

async function listProjects(filters) {
  const rows = await repository.findProjects(filters);
  return {
    items: rows.map((row) => ({
      project: row.project,
      developer: row.developer,
      locality: row.locality,
      propertyType: row.property_type,
      listingType: row.listing_type,
      propertyCount: Number(row.property_count),
    })),
  };
}

async function listProperties({ city, page, pageSize }) {
  const [total, rows] = await Promise.all([
    repository.countCityProperties({ city }),
    repository.findCityProperties({ city, limit: pageSize, offset: (page - 1) * pageSize }),
  ]);

  return {
    total,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
    items: rows.map((row) => ({
      shortCode: encodeShortCode(row.listing_number),
      propertyType: row.property_type,
      listingType: row.listing_type,
      subType: row.sub_type_name,
      bedrooms: row.bedrooms === null ? null : Number(row.bedrooms),
      locality: row.locality,
      city: row.city,
    })),
  };
}

async function listListings({ page, pageSize }) {
  const [total, rows] = await Promise.all([
    repository.countListings(),
    repository.findListings({ limit: pageSize, offset: (page - 1) * pageSize }),
  ]);

  return {
    total,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
    items: rows.map((row) => ({
      shortCode: encodeShortCode(row.listing_number),
      updatedAt: new Date(row.updated_at).toISOString(),
    })),
  };
}

module.exports = {
  listCities,
  listLocalities,
  listResidential,
  listProjects,
  listProperties,
  listListings,
};
