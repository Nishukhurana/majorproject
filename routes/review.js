const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/expressError.js");
const { validateReview } = require("../middleware.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing, isReviewAuthor } = require("../middleware.js");
const reviewController = require("../controllers/review.js");

// 🔹 CREATE REVIEW
router.post(
  "/",
  isLoggedIn,
  validateReview,
  wrapAsync(reviewController.createReview)
);

// 🔹 DELETE REVIEW
router.delete(
  "/:reviewId",isReviewAuthor,
  wrapAsync(reviewController.deleteReview)
);

module.exports = router;