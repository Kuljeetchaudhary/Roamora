const mongoose = require("mongoose")

const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim:true
    },
    description: {
        type: String,
        required: true,
        trim:true
    },
    image: {
        type: String,
        default:"https://i.pinimg.com/736x/21/b5/4d/21b54d06a999cb59f58602f8a32cf4dc.jpg",
        set: ((v) => v === "" ?"https://i.pinimg.com/736x/21/b5/4d/21b54d06a999cb59f58602f8a32cf4dc.jpg":v)
    },
    price: {
        type: Number,
        required:true
    },
    location: { 
        type: String,
        required:true
    },
    country: {
        type: String,
        required:true
    },
    reviews: [
        {
            type: mongoose.Schema.Types.ObjectId, 
            ref:"review"
        }
    ],
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"user"
    }
}, { timestamps: true })

listingSchema.post("findOneAndDelete", async (listing) => {
   await mongoose.model("review").deleteMany({
        _id:{$in:listing.reviews}
    })
    
})

const  listingModel = mongoose.model("listing", listingSchema)
module.exports = listingModel