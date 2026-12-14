async function createContactEnquiry(trx, data) {
  const [row] = await trx("contact_enquiries")
    .insert({
      full_name: data.fullName,
      mobile_number: data.mobileNumber,
      email: data.email,
      city: data.city,
      message: data.message,
    })
    .returning(["id", "created_at"]);

  return row;
}

module.exports = { createContactEnquiry };
