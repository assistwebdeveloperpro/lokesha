async function createReview(trx, data) {
  const [row] = await trx("reviews")
    .insert({
      name: data.name,
      mobile_number: data.mobileNumber,
      email: data.email,
      rating: data.rating,
      description: data.description,
    })
    .returning(["id", "created_at"]);

  return row;
}

module.exports = { createReview };
