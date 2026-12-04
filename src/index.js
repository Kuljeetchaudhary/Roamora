const mongoose = require("mongoose")
const initData = require("./Init/sampleData.js")
const MONGO_URL = process.env.MONGODB_CONNECTION_URL
const listingModel = require("./Models/listing.model.js")


const DBConnect = async () => {
    await mongoose.connect(MONGO_URL)
}
module.exports = DBConnect;

const initializeDatabase = async () => {
  // await listingModel.deleteMany({})
    const ownerId = "6b1261472d2baa16d3f72c6f";

    const dataWithOwner = initData.data.map((listing) => ({
        ...listing,
        owner: ownerId
    }));

    await listingModel.insertMany(dataWithOwner);


    console.log("Data is Initializing")
}
//initializeDatabase() 