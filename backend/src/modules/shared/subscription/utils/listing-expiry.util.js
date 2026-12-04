// A listing with no expiry (admin, staff, pre-launch) never expires
function whereNotExpired(query, column = "p.expires_at") {
  return query.where((builder) => builder.whereNull(column).orWhereRaw(`${column} > now()`));
}

module.exports = { whereNotExpired };
