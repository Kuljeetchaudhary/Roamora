
const mongoose = require("mongoose")
const passportLocalMongoose = require("passport-local-mongoose").default
const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        trim:true
    }
})

userSchema.plugin(passportLocalMongoose)

const userModel = mongoose.model("user", userSchema)

module.exports = userModel;