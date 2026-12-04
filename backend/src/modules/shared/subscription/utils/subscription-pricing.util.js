const isPositiveInt = (value) => Number.isInteger(value) && value > 0;

const PAISE_PER_RUPEE = 100;

// Amounts are whole rupees; only the payment gateway works in paise
const toGatewayAmount = (rupees) => rupees * PAISE_PER_RUPEE;

// Subtotal = additional listings x duration (months) x base price, GST is added on top
function calculatePrice({ additionalListings, durationMonths, basePrice, gstPercent }) {
  if (!isPositiveInt(additionalListings) || !isPositiveInt(durationMonths)) {
    throw new RangeError("additionalListings and durationMonths must be positive integers");
  }
  if (!Number.isInteger(basePrice) || basePrice < 0) {
    throw new RangeError("basePrice must be a non-negative integer");
  }
  if (typeof gstPercent !== "number" || gstPercent < 0) {
    throw new RangeError("gstPercent must be a non-negative number");
  }

  const subtotalAmount = additionalListings * durationMonths * basePrice;
  const gstAmount = Math.round((subtotalAmount * gstPercent) / 100);
  return { subtotalAmount, gstAmount, totalAmount: subtotalAmount + gstAmount };
}

module.exports = { calculatePrice, toGatewayAmount };
