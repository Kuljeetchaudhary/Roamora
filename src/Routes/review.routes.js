const express = require("express")
const Router = express.Router({ mergeParams: true });
const validateReview = require("../Middlewares/validatereview.middleware.utills.js");
const ApiError = require("../utills/ApiErrors.utills.js")
const {reviewOwner,isLoggedIn} = require("../Middlewares/auth.middleware.js")

const reviewControllers = require("../Controllers/review.controllers.js")


Router.post("/", isLoggedIn,validateReview, ApiError(reviewControllers.createReview))
Router.delete("/delete/:reviewId", isLoggedIn, reviewOwner, ApiError(reviewControllers.deleteReview))


module.exports = Router;