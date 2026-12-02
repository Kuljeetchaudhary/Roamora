const express = require("express")
const path = require("path")
require('dotenv').config()
const methodiOverride = require("method-override")
const ejsMate = require("ejs-mate")
const ApiError = require("./utills/ApiErrors.utills.js")
const reviewModel = require("./Models/review.model.js")
const DBConnect = require("./index.js")
const listingRouter = require("./Routes/listing.routes.js")
const reviewRouter = require("./Routes/review.routes.js")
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


app.use("/listings", listingRouter)
app.use("/listings/review/:id", reviewRouter)

DBConnect()
    .then(() => {
        console.log("DB Connected Successfully")
        app.listen(PORT, () => {
            console.log(`APP IS LISTENING AT PORT : ${PORT}`)
        })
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
 * delete review based on id
 * /listing/:id/review/delete/:id
 */

app.delete("/:id/reviews/:reviewId", ApiError(async (req, res) => {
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
        message: err.message || "something went wrong"
    })
});

