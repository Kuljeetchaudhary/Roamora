const mongoose = require("mongoose")
const listingModel = require("../Models/listing.model.js")

module.exports.alllistings = async (req, res) => {
   const allListings = await listingModel.find({});
    res.render("listing/index.ejs", { allListings })
}

module.exports.addnewListForm = (req, res) => {
    res.render("listing/new.ejs")
}

module.exports.getlistById =async (req, res) => {
          const id = req.params.id;
   // 1. Check whether MongoDB ID is valid
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).render("listing/404.ejs");
    }
   const particularList = await listingModel.findById(id).populate("owner").populate({path:"reviews",populate:{path:"owner"}})
  // 2. Check whether listing exists
    if (!particularList) {
        req.flash("error", "listing you want to looking for does not  exists")
        return res.status(404).redirect("/listings");
    }
    res.render("listing/show.ejs", { particularList });
}

module.exports.createList = async (req, res, next) => {
   const { title, description, price, image, location, country } = req.body;
    const newList = await listingModel.create({
        title,
        description,
        image,
        price,
        image,
        location,
        country
    })
    newList.owner = req.user._id;
    await newList.save()
    req.flash("success","New listing added successfully")
    res.redirect("/listings")
}

module.exports.editListForm = async(req, res) => {
    const listing = await listingModel.findById(req.params.id)
    res.render("listing/edit.ejs", { listing })
}

module.exports.editList = async (req, res) => {
    const id = req.params.id;
    const {
        title,
        description,
        price,
        location,
        country
    } = req.body;
    // Find the existing listing
    const editedListing = await listingModel.findByIdAndUpdate(id, {
        title,description,price,location,country
    })
    // Update image only when a new image URL is provided
    if (req.body.listing?.image?.trim()) {
        editedListing.image = req.body.listing.image.trim();
    }
    await editedListing.save();
    req.flash("success", " listing edited successfully")
    res.redirect(`/listings/${id}`);
}

module.exports.deleteList =async (req, res) => {
    const id = req.params.id
    await listingModel.findByIdAndDelete(id)
    req.flash("success", " listing deleted successfully")
    res.redirect("/listings")
}