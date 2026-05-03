const express = require("express");
const router = express.Router();
const { protect } = require("../controllers/authController");
const { authorizeRoles } = require("../middlewares/authorizeRoles");
const aiService = require("../services/ai.service");
const Restaurant = require("../models/restaurant");
const catchAsync = require("../middlewares/catchAsyncErrors");

// Generate AI description for food item
router.post("/generate-food-ai", protect, authorizeRoles("admin"),
  catchAsync(async (req, res) => {
    const data = await aiService.generateDishDescription(req.body);
    res.status(200).json({ success: true, data });
  })
);

// Analyze restaurant reviews
// Analyze restaurant reviews
router.put("/admin/restaurants/:id/analyze", protect, authorizeRoles("admin"),
  catchAsync(async (req, res) => {
    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant.reviews || restaurant.reviews.length === 0)
      return res.status(400).json({ message: "No reviews to analyze" });

    const aiData = await aiService.analyzeRestaurantReviews(restaurant.reviews);

    // Save AI results back to the restaurant
    restaurant.reviewSentiment = aiData.sentiment;
    restaurant.reviewSummaryBullets = aiData.summaryBullets;
    restaurant.reviewTopMentions = aiData.topMentions;
    await restaurant.save();

    res.status(200).json({ success: true, aiData });
  })
);
module.exports = router;