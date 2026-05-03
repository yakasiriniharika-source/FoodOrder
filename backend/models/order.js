const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  restaurant: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant" },
  orderItems: [
    {
      name: String,
      quantity: Number,
      image: String,
      price: Number,
      foodItem: { type: mongoose.Schema.Types.ObjectId, ref: "FoodItem" },
    },
  ],
  deliveryInfo: {
    address: String,
    city: String,
    postalCode: String,
    country: String,
    phoneNo: String,
  },
  paymentInfo: { id: String, status: String },
  itemsPrice: { type: Number, default: 0 },
  taxPrice: { type: Number, default: 0 },
  deliveryPrice: { type: Number, default: 0 },
  finalTotal: { type: Number, default: 0 },
  orderStatus: { type: String, default: "Processing" },
  stripeSessionId: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);