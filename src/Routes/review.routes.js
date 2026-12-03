const express = require("express")
const Router = express.Router({ mergeParams: true });


const ExpressError = require("../utills/ExpressError.utills.js")
const reviewModel = require("../Models/review.model.js")
const validateReview = require("../Middlewares/validatereview.middleware.utills.js");
const ApiError = require("../utills/ApiErrors.utills.js")
const listingModel = require("../Models/listing.model.js");
const {reviewOwner,isLoggedIn} = require("../Middlewares/auth.middleware.js")


Router.post("/", isLoggedIn,validateReview, ApiError(async (req, res) => {
    const id = req.params.id;
    const { rating, comment } = req.body;

    const listing = await listingModel.findById(id)
    if (!listing) {
        req.flash("error", "Listing you want to looking for does not exists")
        throw new ExpressError(500, "Lisiting not found")
    }
    const review = await reviewModel.create({
        rating: parseInt(rating),
        comment
    })
    review.owner = res.locals.user._id 
    await review.save()
    listing.reviews.push(review._id)
    await listing.save()
    req.flash("success", "Review  added successfully")
    res.redirect(`/listings/${id}`)
})
)

Router.delete("/delete/:reviewId", isLoggedIn, reviewOwner, ApiError(async (req, res) => {
    const { id, reviewId } = req.params;
    await reviewModel.findByIdAndDelete(reviewId)
    req.flash("success", "Review deleted successfully")
    res.redirect(`/listings/${id}`)
}))


module.exports = Router;