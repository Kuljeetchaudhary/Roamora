const mongoose = require("mongoose")
const listingModel = require("../Models/listing.model.js")

module.exports.addnewListingForm = (req, res) => {
    res.render("listing/new.ejs")
}

module.exports.alllistings = async (req, res) => {
   const allListings = await listingModel.find({});
    res.render("listing/index.ejs", { allListings });
};

module.exports.getlistById = async (req, res) => {
    const { id } = req.params;
   if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).render("listing/404.ejs");
    }
 const particularList = await listingModel
        .findById(id)
        .populate({
            path: "owner",
            model: "user"
        })
        .populate({
            path: "reviews",
            populate: {
                path: "owner",
                model: "user"
            }
        });

    if (!particularList) {
        req.flash("error", "Listing does not exist");
        return res.redirect("/listings");
    }

    res.render("listing/show.ejs", { particularList });
};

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
  req.flash("success","image is uploaded successfully")
   const { title, description, price,location, country } = req.body;
     await listingModel.create({
        title,
        description,
        price,
        image: {
            url: req.file.path,
            filename:req.file.filename
        },
        location,
        country,
        owner:req.user._id
    })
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