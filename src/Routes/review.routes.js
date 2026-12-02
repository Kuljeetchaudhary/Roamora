const express = require("express")
const Router = express.Router({mergeParams:true});


const ExpressError = require("../utills/ExpressError.utills.js")
const reviewModel = require("../Models/review.model.js")
const validateReview = require("../Middlewares/validatereview.middleware.utills.js");
const ApiError = require("../utills/ApiErrors.utills.js")
const listingModel = require("../Models/listing.model.js")



Router.post("/", validateReview, ApiError(async (req, res) => {
    const id = req.params.id;
    const { rating, comment } = req.body;

    const review = await reviewModel.create({
        rating: parseInt(rating),
        comment
    })
    const listing = await listingModel.findById(id)

    if (!listing) {
        throw new ExpressError(500, "Lisiting not found")
    }
    listing.reviews.push(review._id)

    await listing.save()
    res.redirect(`/listings/${id}`)
})
)
Router.delete("/delete/:reviewId", ApiError(async (req, res) => {
    const { id, reviewId } = req.params;
    await reviewModel.findByIdAndDelete(reviewId)
    res.redirect(`/listings/${id}`)
}))

module.exports = Router;