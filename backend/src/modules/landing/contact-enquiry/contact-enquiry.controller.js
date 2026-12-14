const service = require("./contact-enquiry.service");

async function createContactEnquiry(req, res) {
  try {
    const enquiry = await service.createContactEnquiry(req.body);
    return res.status(201).json({ message: "Thank you! We will get back to you shortly.", enquiry });
  } catch (error) {
    console.error("Contact enquiry module error:", error);
    return res.status(500).json({ message: "Something went wrong. Please try again." });
  }
}

module.exports = { createContactEnquiry };
