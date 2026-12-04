const Joi = require("joi");
const c = require("./plot-land-recently-added.constants");

const text = (max) => Joi.string().trim().max(max).allow("");

const searchQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(c.MAX_PAGE_SIZE).default(c.DEFAULT_PAGE_SIZE),
  keyword: text(150),
  city: text(100),
  locality: text(150),
  listedBy: Joi.string().valid(...Object.keys(c.LISTED_BY_FILTERS)),
});

const propertyIdList = Joi.array()
  .items(Joi.string().guid().required())
  .min(1)
  .max(c.MAX_PROPERTIES_PER_REQUEST)
  .unique()
  .required();

const addPropertiesSchema = Joi.object({ propertyIds: propertyIdList });
const reorderSchema = Joi.object({ propertyIds: propertyIdList });

const propertyIdParamSchema = Joi.object({ propertyId: Joi.string().guid().required() });

module.exports = { searchQuerySchema, addPropertiesSchema, reorderSchema, propertyIdParamSchema };
