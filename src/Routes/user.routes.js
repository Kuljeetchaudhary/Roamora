const express = require("express")
const userModel = require("../Models/user.model")
const Router = express.Router()
const ApiError = require("../utills/ApiErrors.utills.js")
const passport = require("passport")
const { getAcutalPath } = require("../Middlewares/auth.middleware.js")

Router.get("/signup", (req, res) => {
    res.render("listing/signup.ejs")
})


Router.post("/signup", async (req, res, next) => {
    try {
        const { email, username, password } = req.body
        const newUser = new userModel({ email, username })
        const usercreated = await userModel.register(newUser, password)
        req.flash("success", "user created successfully Please login to continue")
        try {
            req.login(usercreated, (err) => {
                if (err) { return next(err) }
                return res.redirect("/listings")
            })

        } catch (err) { next(err) }
    } catch (error) {
        req.flash("error", error.message)
        res.redirect("/signup")
    }
})

Router.get("/login", async (req, res) => {
    res.render("listing/login.ejs")
})

Router.post("/login", getAcutalPath, passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true
}), ApiError(async (req, res) => {
    req.flash("success", "Welcome Back !")
    res.redirect(res.locals.path || "/listings")
}))

Router.post("/logout", (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err)
        }
        req.flash("success", "User logout Successfully")
        res.redirect("/listings")
    })
})


module.exports = Router;