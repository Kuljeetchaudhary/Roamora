const listingSchema = require("./schemaValidation.utils.js");

const validateListing = (req, res, next) => {
    const { error } = listingSchema.validate(req.body);

    if (error) {
        const errorMessage = error.details
            .map((detail) => detail.message)
            .join(", ");

        return next(new Error(errorMessage));
    }

    next();
};

module.exports = validateListing;