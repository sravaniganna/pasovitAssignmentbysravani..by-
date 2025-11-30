const express = require("express");
const auth = require("../middleware/auth");
const Product = require("../models/Product");
const Order = require("../models/Order");
const sendOrderEmail = require("../utils/sendOrderEmail");

const router = express.Router();

router.use(auth);

// POST /api/orders  (create from current cart)
router.post("/", async (req, res) => {
  try {
    await req.user.populate("cartItems.product");
    if (!req.user.cartItems.length) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const items = req.user.cartItems.map((item) => ({
      product: item.product._id,
      name: item.product.name,
      price: item.product.price,
      size: item.size,
      quantity: item.quantity,
    }));

    const totalPrice = items.reduce((sum, it) => sum + it.price * it.quantity, 0);

    const order = await Order.create({
      user: req.user._id,
      items,
      totalPrice,
    });

    // Clear cart
    req.user.cartItems = [];
    await req.user.save();

    // Send email (non-blocking)
    sendOrderEmail({
      to: req.user.email,
      order,
      urlPreviewCallback: (previewUrl) => {
        console.log("Order email preview URL:", previewUrl);
      },
    }).catch((err) => console.error("Email send error:", err));

    res.status(201).json(order);
  } catch (err) {
    console.error("Create order error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/orders (current user's orders)
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error("Get orders error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
