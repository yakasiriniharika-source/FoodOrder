const Order = require("../models/order");
const Cart = require("../models/cartModel");
const getStripe = () => require("stripe")(process.env.STRIPE_SECRET_KEY);
const catchAsync = require("../middlewares/catchAsyncErrors");

// Create Stripe checkout session
exports.createCheckoutSession = catchAsync(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id }).populate("items.foodItem");
  if (!cart || cart.items.length === 0)
    return res.status(400).json({ message: "Cart is empty" });

  const lineItems = cart.items.map((item) => ({
    price_data: {
      currency: "inr",
      product_data: { name: item.foodItem.name },
      unit_amount: Math.round(item.foodItem.price * 100),
    },
    quantity: item.quantity,
  }));

  const stripe = getStripe(); // ✅ FIXED: was getStripe.checkout (function never called)
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: lineItems,
    mode: "payment",
    success_url: `${process.env.FRONTEND_URL}/eats/order/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.FRONTEND_URL}/cart`,
    metadata: {
      userId: req.user.id.toString(),
      restaurantId: cart.restaurant.toString(),
    },
  });

  res.status(200).json({ url: session.url });
});

// Create order after payment success
exports.createOrder = catchAsync(async (req, res) => {
  const { sessionId } = req.body;
  const stripe = getStripe(); // ✅ FIXED
  const session = await stripe.checkout.sessions.retrieve(sessionId);

  if (session.payment_status !== "paid")
    return res.status(400).json({ message: "Payment not completed" });

  const cart = await Cart.findOne({ user: session.metadata.userId }).populate("items.foodItem");
  const orderItems = cart.items.map((item) => ({
    name: item.foodItem.name,
    quantity: item.quantity,
    image: item.foodItem.images?.[0]?.url,
    price: item.foodItem.price,
    foodItem: item.foodItem._id,
  }));

  const finalTotal = orderItems.reduce((acc, i) => acc + i.price * i.quantity, 0);

  const order = await Order.create({
    user: session.metadata.userId,
    restaurant: session.metadata.restaurantId,
    orderItems,
    paymentInfo: { id: session.payment_intent, status: "paid" },
    finalTotal,
    orderStatus: "Processing",
    stripeSessionId: sessionId,
  });

  await Cart.deleteOne({ user: session.metadata.userId });
  res.status(201).json({ success: true, order });
});

// Get my orders
exports.myOrders = catchAsync(async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).populate("restaurant", "name");
  res.status(200).json({ success: true, orders });
});

// Get single order
exports.getOrderDetails = catchAsync(async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate("user", "name")
    .populate("restaurant", "name");
  res.status(200).json({ success: true, order });
});