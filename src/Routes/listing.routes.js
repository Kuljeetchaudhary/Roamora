const express = require("express")
const Router = express.Router();
const mongoose = require("mongoose")

const ApiError = require("../utills/ApiErrors.utills.js")
const validateListing = require("../Middlewares/validateListing.middleware.js")
const listingModel = require("../Models/listing.model.js");
const {isLoggedIn}  = require("../Middlewares/auth.middleware.js")

/**
 * lisiting home page
 * GET --> /lisintgs
 */
Router.get("/", ApiError(async (req, res) => {

    const allListings = await listingModel.find({});
    res.render("listing/index.ejs", { allListings })
})
)

/**
 * new listing add route
 * GET --> /listings/mew
 */
Router.get("/new",isLoggedIn,ApiError((req, res) => {
    res.render("listing/new.ejs")
})
)


/**
 * Show route
 * GET --> /listings/:id
 */
Router.get("/:id", ApiError(async (req, res) => {

    const id = req.params.id;

    // 1. Check whether MongoDB ID is valid
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).render("listing/404.ejs");
    }

    const particularList = await listingModel.findById(id).populate("reviews").populate("owner")

    // 2. Check whether listing exists
    if (!particularList) {
        req.flash("error", "listing you want to looking for does not  exists")

        return res.status(404).redirect("/listings");
    }
    res.render("listing/show.ejs", { particularList });

}));

/**
 * create listing route
 * POST -->  /listings/create
 */
Router.post("/create", isLoggedIn,validateListing, ApiError(async (req, res, next) => {

    const { title, description, price, image, location, country } = req.body;
    const newList = await listingModel.create({
        title,
        description,
        image,
        price,
        image,
        location,
        country
    })
    newList.owner = req.user._id;
    await newList.save()
    req.flash("success","New listing added successfully")
    res.redirect("/listings")
})
)


/**
 * edit partricular listing
 * GET -->  /lisitngs/edit/id
 */

Router.get("/edit/:id", isLoggedIn, ApiError(async (req, res) => {
    const listing = await listingModel.findById(req.params.id)
    res.render("listing/edit.ejs", { listing })

})
)

/**
 * save edit data 
 * POST -->/lisings/edit/save/:id
 */

Router.post("/edit/save/:id", isLoggedIn, validateListing, ApiError(async (req, res) => {
    const id = req.params.id;
    const {
        title,
        description,
        price,
        location,
        country
    } = req.body;
    // Find the existing listing
    const editedListing = await listingModel.findById(id);
    editedListing.title = title;
    editedListing.description = description;
    editedListing.price = price;
    editedListing.location = location;
    editedListing.country = country;
    // Update image only when a new image URL is provided
    if (req.body.listing?.image?.trim()) {
        editedListing.image = req.body.listing.image.trim();
    }
    await editedListing.save();
    req.flash("success", " listing edited successfully")
    res.redirect(`/listings/${id}`);
})
)


/**
 * Delete listing
 * DELETE /listigs/delete/id
 */
Router.delete("/delete/:id", isLoggedIn, ApiError(async (req, res) => {
    const id = req.params.id
    await listingModel.findByIdAndDelete(id)
    req.flash("success", " listing deleted successfully")

    res.redirect("/listings")
})
)

/**
 * psot route to add review
 * /listings/review/id
 */


module.exports = Router;