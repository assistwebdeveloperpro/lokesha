const fs = require("fs/promises");
const path = require("path");

const BACKEND_ROOT = path.join(__dirname, "../../..");
const PUBLIC_DIR = path.join(BACKEND_ROOT, "uploads", "properties");
const PRIVATE_DIR = path.join(BACKEND_ROOT, "storage", "property-brochures");
const PUBLIC_PREFIX = "/uploads/properties";
const PRIVATE_PREFIX = "/storage/property-brochures";

async function moveFile(from, to) {
  await fs.mkdir(path.dirname(to), { recursive: true });
  try {
    await fs.rename(from, to);
  } catch (error) {
    if (error.code !== "EXDEV") throw error;
    await fs.copyFile(from, to);
    await fs.rm(from, { force: true });
  }
}

async function exists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

// A file already at the target is skipped, so a rerun after a partial failure is safe
async function relocate(knex, { fromDir, fromPrefix, toDir, toPrefix }) {
  const rows = await knex("property_media")
    .where({ category: "brochure" })
    .andWhere("file_path", "like", `${fromPrefix}/%`)
    .select("id", "property_id", "file_path");

  for (const row of rows) {
    const name = path.basename(row.file_path);
    const source = path.join(fromDir, row.property_id, name);
    const target = path.join(toDir, row.property_id, name);

    if (await exists(source)) await moveFile(source, target);
    else if (!(await exists(target))) console.warn(`Brochure file not found, path updated only: ${row.file_path}`);

    await knex("property_media")
      .where({ id: row.id })
      .update({ file_path: `${toPrefix}/${row.property_id}/${name}` });
  }
}

/** @param {import('knex').Knex} knex */
exports.up = async function up(knex) {
  await relocate(knex, {
    fromDir: PUBLIC_DIR,
    fromPrefix: PUBLIC_PREFIX,
    toDir: PRIVATE_DIR,
    toPrefix: PRIVATE_PREFIX,
  });
};

/** @param {import('knex').Knex} knex */
exports.down = async function down(knex) {
  await relocate(knex, {
    fromDir: PRIVATE_DIR,
    fromPrefix: PRIVATE_PREFIX,
    toDir: PUBLIC_DIR,
    toPrefix: PUBLIC_PREFIX,
  });
};
