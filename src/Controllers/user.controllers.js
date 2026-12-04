const userModel = require("../Models/user.model")


module.exports.userSignInForm = (req, res) => {
    res.render("listing/signup.ejs")
}

module.exports.userSignin = async (req, res, next) => {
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
}

module.exports.userLoginForm = async (req, res) => {
    res.render("listing/login.ejs")
}

module.exports.userLogin = async (req, res) => {
    req.flash("success", "Welcome Back !")
    res.redirect(res.locals.path || "/listings")
}

module.exports.userLogout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err)
        }
        req.flash("success", "User logout Successfully")
        res.redirect("/listings")
    })
}