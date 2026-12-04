const service = require("./featured-properties.service");
const { handleError } = require("../../../shared/property/controllers/property.controller");

function createController(featuredType) {
  async function searchProperties(req, res) {
    try {
      return res.status(200).json(await service.searchProperties(featuredType, req.validatedQuery));
    } catch (error) {
      return handleError(res, error);
    }
  }

  async function listEntries(req, res) {
    try {
      return res.status(200).json(await service.listEntries(featuredType));
    } catch (error) {
      return handleError(res, error);
    }
  }

  async function addProperties(req, res) {
    try {
      return res.status(201).json(await service.addProperties(featuredType, req.body.propertyIds));
    } catch (error) {
      return handleError(res, error);
    }
  }

  async function removeProperty(req, res) {
    try {
      await service.removeProperty(featuredType, req.params.propertyId);
      return res.status(204).send();
    } catch (error) {
      return handleError(res, error);
    }
  }

  async function saveOrder(req, res) {
    try {
      await service.saveOrder(featuredType, req.body.propertyIds);
      return res.status(204).send();
    } catch (error) {
      return handleError(res, error);
    }
  }

  return { searchProperties, listEntries, addProperties, removeProperty, saveOrder };
}

module.exports = { createController };
