const Joi = require("joi")
const joi = require("joi")

const listingSchema = joi.object({
    title: Joi.string().trim().min(3).max(100).required(),
    description: Joi.string().trim().min(10).required(),
    price: Joi.number().positive().required(),
    image: Joi.string().uri().allow("", null).optional(),
    location: Joi.string().trim().required(),
    country: Joi.string().trim().required()
});
module.exports = listingSchema