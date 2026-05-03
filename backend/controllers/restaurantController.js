const Restaurant = require("../models/restaurant");
const catchAsync = require("../middlewares/catchAsyncErrors");
const ErrorHandler = require("../utils/errorHandler");

exports.getAllRestaurants = catchAsync(async (req, res) => {
  const keyword = req.query.keyword
    ? { name: { $regex: req.query.keyword, $options: "i" } } : {};
  const restaurants = await Restaurant.find(keyword);
  res.status(200).json({ success: true, count: restaurants.length, restaurants });
});

exports.createRestaurant = catchAsync(async (req, res) => {
  const restaurant = await Restaurant.create(req.body);
  res.status(201).json({ success: true, data: restaurant });
});

exports.getRestaurant = catchAsync(async (req, res, next) => {
  const restaurant = await Restaurant.findById(req.params.storeId);
  if (!restaurant) return next(new ErrorHandler("Restaurant not found", 404));
  res.status(200).json({ success: true, restaurant });
});

exports.deleteRestaurant = catchAsync(async (req, res, next) => {
  const restaurant = await Restaurant.findByIdAndDelete(req.params.storeId);
  if (!restaurant) return next(new ErrorHandler("Restaurant not found", 404));
  res.status(200).json({ success: true, message: "Restaurant deleted" });
});