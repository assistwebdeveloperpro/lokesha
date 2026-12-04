const service = require("./plot-land-recently-added.service");
const { handleError } = require("../../../shared/property/controllers/property.controller");

async function searchProperties(req, res) {
  try {
    return res.status(200).json(await service.searchProperties(req.validatedQuery));
  } catch (error) {
    return handleError(res, error);
  }
}

async function listEntries(req, res) {
  try {
    return res.status(200).json(await service.listEntries());
  } catch (error) {
    return handleError(res, error);
  }
}

async function addProperties(req, res) {
  try {
    return res.status(201).json(await service.addProperties(req.body.propertyIds));
  } catch (error) {
    return handleError(res, error);
  }
}

async function removeProperty(req, res) {
  try {
    await service.removeProperty(req.params.propertyId);
    return res.status(204).send();
  } catch (error) {
    return handleError(res, error);
  }
}

async function saveOrder(req, res) {
  try {
    await service.saveOrder(req.body.propertyIds);
    return res.status(204).send();
  } catch (error) {
    return handleError(res, error);
  }
}

module.exports = { searchProperties, listEntries, addProperties, removeProperty, saveOrder };
