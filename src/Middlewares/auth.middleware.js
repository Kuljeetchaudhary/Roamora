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



module.exports = {isLoggedIn , getAcutalPath}