const service = require("./property-brochure.service");

function handleError(res, error) {
  if (error.statusCode) {
    return res.status(error.statusCode).json({ message: error.message });
  }

  console.error("Property brochure module error:", error);
  return res.status(500).json({ message: "Something went wrong" });
}

async function recordCompletedDownload(userId, download) {
  try {
    await service.recordDownload(userId, download);
  } catch (error) {
    console.error("Property brochure download was not recorded:", error);
  }
}

async function downloadBrochure(req, res) {
  try {
    const download = await service.prepareDownload(req.params.id);

    return res.download(download.absolutePath, download.fileName, (error) => {
      if (error) {
        if (!res.headersSent) handleError(res, error);
        return;
      }
      void recordCompletedDownload(req.user.id, download);
    });
  } catch (error) {
    return handleError(res, error);
  }
}

module.exports = { downloadBrochure };
