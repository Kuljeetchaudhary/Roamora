const multer = require("multer")
const { storage }=require("../cloudinaryConfig.js") 

const upload = multer({ storage })

module.exports = upload