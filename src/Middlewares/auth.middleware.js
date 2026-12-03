
const listingModel = require("../Models/listing.model.js")
const reviewModel = require("../Models/review.model.js")

const isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.path = req.originalUrl
        req.flash("error", "Unauthorised Access Login to continue")
        return res.redirect("/signup")
    }
    next()
}

const getAcutalPath = ((req, res, next) => {
    if (req.originalUrl) {
        res.locals.path = req.session.path
    }
    next()
})


const isOwner = (async (req, res, next) => {
    const { id } = req.params;
     const listing = await listingModel.findById(id);
       if (!listing.owner._id.equals(res.locals.user._id)) {
           req.flash("error", "You are not the owner of this listing")
            return res.redirect(`/listings/${id}`);
    }
    next()
})

const reviewOwner = (async (req, res, next) => {
    const { id, reviewId } = req.params;
    const review = await reviewModel.findById(reviewId)
   if (!review.owner._id.equals(res.locals.user._id)) {
        req.flash("error", "You cann't delete this review")
        return res.redirect(`/listings/${id}`)
    }
    next()
    
})


module.exports = { isLoggedIn, getAcutalPath, isOwner, reviewOwner }