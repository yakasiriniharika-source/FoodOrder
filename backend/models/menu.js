const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema({
  restaurant: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true },
  menu: [
    {
      category: { type: String, required: true },
      items: [{ type: mongoose.Schema.Types.ObjectId, ref: "FoodItem" }],
    },
  ],
}, { timestamps: true });

module.exports = mongoose.model("Menu", menuSchema);