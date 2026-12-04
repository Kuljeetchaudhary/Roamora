const express = require("express")
const Router = express.Router();

const ApiError = require("../utills/ApiErrors.utills.js")
const validateListing = require("../Middlewares/validateListing.middleware.js")
const { isLoggedIn, isOwner }  = require("../Middlewares/auth.middleware.js")

const listingControllers = require("../Controllers/listings.controllers.js")

const upload = require("../Middlewares/multer.middleware.js")

/**
 * lisiting home page
 * GET --> /lisintgs
 */
Router.get("/", ApiError(listingControllers.alllistings))

/**
 * new listing add route
 * GET --> /listings/mew
 */
Router.get("/new", isLoggedIn, ApiError(listingControllers.addnewListingForm))


/**
 * Show route
 * GET --> /listings/:id
 */
Router.get("/:id", ApiError(listingControllers.getlistById));

/**
 * create listing route
 * POST -->  /listings/create
 */
Router.post("/create", isLoggedIn,validateListing,upload.single("image"), ApiError(listingControllers.createList))


/**
 * edit partricular listing
 * GET -->  /lisitngs/edit/id
 */

Router.get("/edit/:id", isLoggedIn, isOwner, ApiError(listingControllers.editListForm))

/**
 * save edit data 
 * POST -->/lisings/edit/save/:id
 */

Router.post("/edit/save/:id", isLoggedIn, isOwner, validateListing, ApiError(listingControllers.editList))


/**
 * Delete listing
 * DELETE /listigs/delete/id
 */
Router.delete("/delete/:id", isLoggedIn, isOwner, ApiError(listingControllers.deleteList))

/**
 * psot route to add review
 * /listings/review/id
 */


module.exports = Router;