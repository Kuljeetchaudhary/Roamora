if (process.env.NODE_ENV != "production") {
    require('dotenv').config()
}
const express = require("express")
const path = require("path")
const methodiOverride = require("method-override")
const ejsMate = require("ejs-mate")
const session = require("express-session")
const MongoStore = require('connect-mongo').default;
const flash = require("connect-flash")
const userModel = require("./Models/user.model.js")
const passport = require("passport")
const LocalStrategy = require("passport-local")


const ApiError = require("./utills/ApiErrors.utills.js")
const DBConnect = require("./index.js")


const listingRouter = require("./Routes/listing.routes.js")
const reviewRouter = require("./Routes/review.routes.js")
const userRouter = require("./Routes/user.routes.js")


const app = express()
const PORT = process.env.PORT || 3000;

const store = MongoStore.create({
    mongoUrl: process.env.MONGODB_CONNECTION_URL,
    crypto: {
        secret: process.env.SESSION_SECRET_KEY
    },
    touchAfter: 24 * 3600
})
store.on("error", (error) => {
    console.log("OOPS SOME ERROR OCCURED FROM MONGO STORE",error)
})

const options = {
    store,
    secret: process.env.SESSION_SECRET_KEY,
    resave: false,
    saveUninitialized: true,
    cookie: {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000

    }
}

app.use(session(options))
app.use(flash())


//middlewares
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(methodiOverride("_method"))
app.use(express.static(path.join(__dirname, "../public")))

app.set("view engine", "ejs")
app.set("views", __dirname)
app.engine("ejs", ejsMate)


app.use(passport.initialize())
app.use(passport.session())
passport.use(new LocalStrategy(userModel.authenticate()))
passport.serializeUser(userModel.serializeUser())
passport.deserializeUser(userModel.deserializeUser())


app.use((req, res, next) => {
    res.locals.success = req.flash("success")
    res.locals.error = req.flash("error")
    res.locals.user = req.user;

    next()
})

app.use("/listings", listingRouter)
app.use("/listings/review/:id", reviewRouter)
app.use("/", userRouter)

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

