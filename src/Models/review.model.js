const mongoose = require("mongoose")

const reviewSchema = new mongoose.Schema({
    comment: {
        type: String,
        trim: true,
    },
    rating: {
        type:Number,
        min: 1,
        max: 5
    },
    createdAt: {
        type: Date,
        default: Date.now()
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"user"
    }

}, { timestamps: true })

reviewSchema.post("findOneAndDelete", async function(review){
    if(review) {
        await mongoose.model("listing").updateOne(
            { reviews: review._id },
            { $pull: { reviews: review._id } }
            
        );
    }
})

const reviewModel = new mongoose.model("review", reviewSchema)

module.exports = reviewModel;

