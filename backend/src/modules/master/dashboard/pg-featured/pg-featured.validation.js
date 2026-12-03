const Joi = require("joi");
const c = require("./pg-featured.constants");

const text = (max) => Joi.string().trim().max(max).allow("");

const searchQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(c.MAX_PAGE_SIZE).default(c.DEFAULT_PAGE_SIZE),
  keyword: text(150),
  city: text(100),
  locality: text(150),
  priceMin: Joi.number().min(0),
  priceMax: Joi.number().when("priceMin", {
    is: Joi.exist(),
    then: Joi.number().min(Joi.ref("priceMin")),
    otherwise: Joi.number().min(0),
  }),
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
