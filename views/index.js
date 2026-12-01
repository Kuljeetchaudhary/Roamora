const mongoose = require("mongoose")
const initData = require("./Init/sampleData.js")

const listingModel = require("./Models/listing.model.js")


const MONGO_URL = "mongodb://127.0.0.1:27017/juzy"

const DBConnect = async () => {
    await mongoose.connect(MONGO_URL)
}
DBConnect()
    .then(() => {
        console.log("DB Connected Successfully")
    })
    .catch((err) => {
        console.log("OOPS SOME ERROR OCCURS", err)
    })

const initializeDatabase = async () => {
    await listingModel.deleteMany({})
    await listingModel.insertMany(initData.data)

    console.log("Data is Initializing")
}
initializeDatabase() 