const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  address: { type: String, required: true },
  isVeg: { type: Boolean, default: false },
  ratings: { type: Number, default: 0 },
  numOfReviews: { type: Number, default: 0 },
  location: {
    type: { type: String, default: "Point" },
    coordinates: [Number],
  },
  images: [{ public_id: String, url: String }],
  reviews: [{ name: String, rating: Number, Comment: String }],
  // AI fields
  reviewSentiment: { type: String, default: "" },
  reviewSummaryBullets: { type: [String], default: [] },
  reviewTopMentions: { type: [String], default: [] },
}, { timestamps: true });

module.exports = mongoose.model("Restaurant", restaurantSchema);