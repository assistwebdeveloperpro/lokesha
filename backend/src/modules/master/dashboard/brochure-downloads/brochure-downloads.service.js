const repository = require("./brochure-downloads.repository");

const toNumberOrNull = (value) => (value === null || value === undefined ? null : Number(value));

const toDownload = (row) => ({
  id: row.id,
  user: { name: row.user_name, mobile: row.user_mobile, email: row.user_email },
  property: {
    id: row.property_id,
    title: row.project_name || row.property_title,
    listingNumber: Number(row.listing_number),
    listedBy: row.listed_by,
    propertyType: row.property_type,
    listingType: row.listing_type,
    locality: row.locality,
    city: row.city,
    price: toNumberOrNull(row.price),
    areaSqft: toNumberOrNull(row.area_sqft),
  },
  downloadedAt: row.downloaded_at,
});

async function listDownloads(query) {
  const [rows, total] = await Promise.all([repository.findDownloads(query), repository.countDownloads()]);

  return { items: rows.map(toDownload), page: query.page, limit: query.limit, total };
}

module.exports = { listDownloads };
