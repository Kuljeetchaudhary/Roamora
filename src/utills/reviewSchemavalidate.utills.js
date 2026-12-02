const Joi = require("joi");

const reviewSchema = Joi.object({
    rating: Joi.number()
        .integer()
        .min(1)
        .max(5)
        .required(),

    comment: Joi.string()
        .trim()
        .min(3)
        .max(500)
        .required()
});

module.exports = { reviewSchema };