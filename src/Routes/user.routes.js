const express = require("express")
const Router = express.Router()
const ApiError = require("../utills/ApiErrors.utills.js")
const passport = require("passport")
const { getAcutalPath } = require("../Middlewares/auth.middleware.js")
const userControllers = require("../Controllers/user.controllers.js")

Router
    .route("/signup")
    .get(userControllers.userSignInForm)
    .post(userControllers.userSignin)

Router
    .route("/login")
    .get(userControllers.userLoginForm)
    .post(getAcutalPath, passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true
    }), ApiError(userControllers.userLogin))

Router.post("/logout",userControllers.userLogout)

module.exports = Router;