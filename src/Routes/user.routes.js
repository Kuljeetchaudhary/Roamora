const express = require("express")
const userModel = require("../Models/user.model")
const Router = express.Router()
const ApiError = require("../utills/ApiErrors.utills.js")
const passport = require("passport")

Router.get("/signup", (req, res) => {
    res.render("listing/signup.ejs")
})


Router.post("/signup", async (req, res) => {
    try {
        const { email, username, password } = req.body
        const newUser = new userModel({ email, username })
        const usercreated = await userModel.register(newUser, password)
        req.flash("success", "user created successfully Please login to continue")
        console.log(usercreated)
        res.redirect("/listings")
    } catch (error) {
        req.flash("error", error.message)
        res.redirect("/signup")
   }
})

Router.get("/login", async (req, res) => {
    res.render("listing/login.ejs")
})

Router.post("/login", passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true
}), ApiError(async (req, res) => {
    req.flash("success", "Welcome Back !")
    req.flash("error","Invalid Credentials")
    res.redirect("/listings")
}))


module.exports = Router;