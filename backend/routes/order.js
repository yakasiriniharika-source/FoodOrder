const express = require("express");
const router = express.Router();
const orderCtrl = require("../controllers/orderController");
const { protect } = require("../controllers/authController");

router.post("/checkout", protect, orderCtrl.createCheckoutSession);
router.post("/create", protect, orderCtrl.createOrder);
router.get("/me", protect, orderCtrl.myOrders);
router.get("/:id", protect, orderCtrl.getOrderDetails);

module.exports = router;