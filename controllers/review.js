const Review = require("../models/review.js");
const Listing = require("../models/listing.js"); 

module.exports.createReview = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);

    const newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    

    listing.reviews.push(newReview._id);
    await newReview.save();
    await listing.save();

    // ⚡️ Add flash
    req.flash("success", "Review added successfully!");

    res.redirect(`/listings/${listing._id}`);
  };

  module.exports.deleteReview = async (req, res) => {
    const { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);

    // ⚡️ Add flash
    req.flash("success", "Review deleted successfully!");

    res.redirect(`/listings/${id}`);
  };