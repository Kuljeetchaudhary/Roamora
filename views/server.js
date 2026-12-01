const express = require("express")
const mongoose = require("mongoose")
const listingModel = require("./Models/listing.model")
const path = require("path")
require('dotenv').config()
const methodiOverride = require("method-override")
const ejsMate = require("ejs-mate")
const ApiError = require("./utills/ApiErrors.utills.js")
const ExpressError = require("./utills/ExpressError.utills.js")
const validateListing = require("./utills/validateListing.js")
const reviewModel = require("./Models/review.model.js")
const validateReview = require("./utills/validatereview.utills.js")


//configures
const app = express()
const PORT = process.env.PORT || 3000;


//middlewares
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(methodiOverride("_method"))
app.use(express.static(path.join(__dirname, "../public")))
app.set("view engine", "ejs")
app.set("views", __dirname)
app.engine("ejs", ejsMate)



// databse
const MONGO_URL = process.env.MONGODB_CONNECTION_URL

const DBConnect = async () => {
    await mongoose.connect(MONGO_URL)
}
DBConnect()
    .then(() => {
        console.log("DB Connected Successfully")
    })
    .catch((err) => {
        console.log("OOPS SOME ERROR OCCURS", err)
    })


//REST API's

app.get("/", ApiError((req, res) => {
    res.redirect("/listings");

}));

app.get("/contact", ApiError((req, res) => {
    res.render("listing/contact.ejs");
}));

/**
 * lisiting home page
 * GET --> /lisintgs
 */
app.get("/listings", ApiError(async (req, res) => {

    const allListings = await listingModel.find({});
    res.render("listing/index.ejs", { allListings })
})
)

/**
 * new listing add route
 * GET --> /listings/mew
 */
app.get("/listings/new", ApiError((req, res) => {
    res.render("listing/new.ejs")
})
)


/**
 * Show route
 * GET --> /listings/:id
 */
app.get("/listings/:id", ApiError(async (req, res) => {

    const id = req.params.id;

    // 1. Check whether MongoDB ID is valid
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).render("listing/404.ejs");
    }

    const particularList = await listingModel.findById(id).populate("reviews")

    // 2. Check whether listing exists
    if (!particularList) {
        return res.status(404).render("listing/404.ejs");
    }

    res.render("listing/show.ejs", { particularList });

}));

/**
 * create listing route
 * POST -->  /listings/create
 */
app.post("/listings/create", validateListing , ApiError(async (req, res, next) => {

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
    res.redirect("/listings")
})
)


/**
 * edit partricular listing
 * GET -->  /lisitngs/edit/id
 */

app.get("/listings/edit/:id", ApiError(async (req, res) => {
    const listing = await listingModel.findById(req.params.id)
    res.render("listing/edit.ejs", { listing })

})
)

/**
 * save edit data 
 * POST -->/lisings/edit/save/:id
 */

app.post("/listings/edit/save/:id", validateListing, ApiError(async (req, res) => {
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
    res.redirect(`/listings/${id}`);
})
)


/**
 * Delete listing
 * DELETE /listigs/delete/id
 */
app.delete("/listings/delete/:id", ApiError(async (req, res) => {
    const id = req.params.id
    await listingModel.findByIdAndDelete(id)
    res.redirect("/listings")
})
)

/**
 * psot route to add review
 * /listings/review/id
 */
app.post("/listings/review/:id", validateReview, ApiError(async (req, res) => {
    const id = req.params.id;
    const { rating, comment } = req.body;

    const review = await reviewModel.create({
        rating:parseInt(rating),
        comment
    })
    const listing = await listingModel.findById(id)

    if (!listing) {
        throw new ExpressError(500,"Lisiting not found")
    }
    listing.reviews.push(review._id) 

    await listing.save()
   res.redirect(`/listings/${id}`)
})
)
 


/**
 * delete review based on id
 * /listing/:id/review/delete/:id
 */

app.delete("/listings/:id/reviews/:reviewId", ApiError(async (req, res) => {
    const { id, reviewId } = req.params;
    await reviewModel.findByIdAndDelete(reviewId)
    res.redirect(`/listings/${id}`)
   }))

app.all("/{*splat}", (req, res) => {
    res.status(404).render("listing/404.ejs");
});


app.use((err, req, res, next) => {
    console.error(err)

    if (res.headersSent) {
        return next(err);
    }

    const statusCode = err.statusCode || err.status || 500;
    res.status(statusCode).render("listing/error.ejs", {
        statusCode,
        message:err.message || "something went wrong"
    })
});

app.listen(PORT, () => {
    console.log(`APP IS LISTENING AT PORT : ${PORT}`)
})