const mongoose = require("mongoose")
// const initData = require("./Init/sampleData.js")
const MONGO_URL = process.env.MONGODB_CONNECTION_URL
// const listingModel = require("./Models/listing.model.js")


const DBConnect = async () => {
    await mongoose.connect(MONGO_URL)
}
module.exports = DBConnect;

// const initializeDatabase = async () => {
//     //await listingModel.deleteMany({})
//     await listingModel.insertMany(initData.data)

//     console.log("Data is Initializing")
// }
// initializeDatabase() 