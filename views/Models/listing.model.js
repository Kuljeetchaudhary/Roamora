const mongoose = require("mongoose")
const { type } = require("node:os")

const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        requuired: true,
        trim:true
    },
    description: {
        type: String,
        requuired: true,
        trim:true
    },
    image: {
        type: String,
        default:"https://i.pinimg.com/736x/21/b5/4d/21b54d06a999cb59f58602f8a32cf4dc.jpg",
        set: ((v) => v === "" ?"https://i.pinimg.com/736x/21/b5/4d/21b54d06a999cb59f58602f8a32cf4dc.jpg":v)
    },
    price: {
        type: Number,
        requuired:true
    },
    location: {
        type: String,
        requuired:true
    },
    country: {
        type: String,
        requuired:true
    }
}, { timestamps: true })

const  listingModel = mongoose.model("listing", listingSchema)
module.exports = listingModel