const listingSchema = require("./schemaValidation.utils.js");
const ExpressError = require("./ExpressError.utills.js")

const validateListing = (req, res, next) => {
    const { error } = listingSchema.validate(req.body);

    if (error) {
        const errorMessage = error.details
            .map((detail) => detail.message)
            .join(", ");
        return next(new ExpressError(500, "Schema validation is Failed Through JOI"));

    }
    next();
};

module.exports = validateListing;