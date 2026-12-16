const { db } = require("../../../config/db");

const TABLE = "admins";

async function findAdminByEmail(email) {
  return db(TABLE).where({ email }).first();
}

async function setOtp(email, otpCode, otpExpiresAt) {
  return db(TABLE).where({ email }).update({
    otp_code: otpCode,
    otp_expires_at: otpExpiresAt,
    updated_at: db.fn.now(),
  });
}

async function clearOtp(adminId) {
  return db(TABLE).where({ id: adminId }).update({
    otp_code: null,
    otp_expires_at: null,
    updated_at: db.fn.now(),
  });
}

async function getAdminAndOtp(email) {
  return db(TABLE)
    .where({ email })
    .select("id", "name", "otp_code", "otp_expires_at")
    .first();
}

async function findAdminById(id) {
  return db(TABLE)
    .where({ id })
    .select("id", "name", "email", "created_at", "updated_at")
    .first();
}

module.exports = {
  findAdminByEmail,
  setOtp,
  clearOtp,
  getAdminAndOtp,
  findAdminById,
};
