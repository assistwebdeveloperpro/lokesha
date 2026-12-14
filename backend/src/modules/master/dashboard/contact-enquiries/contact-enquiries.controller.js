const service = require("./contact-enquiries.service");

function handleError(res, error) {
  if (error.statusCode) {
    return res.status(error.statusCode).json({ message: error.message });
  }

  console.error("Contact enquiries module error:", error);
  return res.status(500).json({ message: "Something went wrong. Please try again." });
}

const respond = (action) => async (req, res) => {
  try {
    return res.status(200).json(await action(req));
  } catch (error) {
    return handleError(res, error);
  }
};

const listContactEnquiries = respond((req) => service.listContactEnquiries(req.validatedQuery));
const deleteContactEnquiry = respond((req) => service.deleteContactEnquiry(req.params.id));

module.exports = { listContactEnquiries, deleteContactEnquiry };
