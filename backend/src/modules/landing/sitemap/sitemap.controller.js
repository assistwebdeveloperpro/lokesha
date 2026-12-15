const service = require("./sitemap.service");

const respondWith = (load) => async (req, res) => {
  try {
    return res.status(200).json(await load(req.validatedQuery));
  } catch (error) {
    console.error("Sitemap module error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

module.exports = {
  listCities: respondWith(() => service.listCities()),
  listLocalities: respondWith(service.listLocalities),
  listResidential: respondWith(service.listResidential),
  listProjects: respondWith(service.listProjects),
  listProperties: respondWith(service.listProperties),
  listListings: respondWith(service.listListings),
};
