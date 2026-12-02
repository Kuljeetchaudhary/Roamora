const { reviewSchema } = require("../utills/reviewSchemavalidate.utills.js");
const ExpressError = require("../utills/ExpressError.utills.js");

const validateReview = (req, res, next) => {
    const { error } = reviewSchema.validate(req.body);

    if (error) {
        const errorMessage = error.details
            .map(detail => detail.message)
            .join(", ");

        return next(new ExpressError(400, errorMessage));
    }

    next();
};

module.exports = validateReview;