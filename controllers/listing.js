const Listing = require("../models/listing.js");
const multer = require("multer");
const {storage} = require("../cloudConfig.js"); 
const upload = multer({storage});



module.exports.index = async (req, res) => {
  const allListings = await Listing.find({});
  console.log("Listings found:", allListings); // 👈 check kya mil raha
  res.render("listings/index", { allListings });
};

module.exports.renderNewForm = (req, res) => {
  if(!req.isAuthenticated()){
    req.flash("error","You must be logged in to create listing!");
    return res.redirect("/login");
  }
  res.render("listings/new.ejs");
};

module.exports.showListings = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id).populate({path:"reviews", populate:{path:"author"}}).populate("owner");
    if (!listing) {
      req.flash("error", "Listing not found!");
      return res.redirect("/listings");
    }
    res.render("listings/show.ejs", { listing });
};


const axios = require("axios");

module.exports.createListings = async (req, res) => {

  let location = req.body.listing.location;

  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${location}`;

  const geoResponse = await fetch(url);
  const data = await geoResponse.json();

  if(!data || data.length === 0){
    req.flash("error","Location not found");
    return res.redirect("/listings/new");
  }

  const geometry = {
    type: "Point",
    coordinates: [
      parseFloat(data[0].lon),
      parseFloat(data[0].lat)
    ]
  };

  console.log("Geometry:", geometry);

  let urlImg = req.file.path;
  let filename = req.file.filename;

  const newListing = new Listing(req.body.listing);

  newListing.owner = req.user._id;

  newListing.image = {
    url: urlImg,
    filename: filename
  };

  newListing.geometry = geometry;

  await newListing.save();

  req.flash("success", "New Listing Created!");
  res.redirect("/listings");
};
module.exports.renderEditForm = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id).populate("reviews");
    if(!listing){
      req.flash("error","Listing not found!");
      return res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url ;
    originalImageUrl.replace("/upload", "/upload/h_300,w_350")
    res.render("listings/edit.ejs", { listing ,originalImageUrl});
};

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing});
     if(typeof req.file !="undefined"){
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url , filename};
    await listing.save();
     }
    req.flash("success","Listing updated successfully!");
    res.redirect(`/listings/${id}`);
   };

module.exports.deleteListings = async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success","Listing deleted successfully!");
    res.redirect("/listings");
};