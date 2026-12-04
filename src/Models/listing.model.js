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
        url: {
            type: String,
            required: true
        },
        filename: {
            type: String,
            required: true
        }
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