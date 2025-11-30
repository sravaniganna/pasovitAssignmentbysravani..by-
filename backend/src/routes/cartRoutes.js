const express = require("express");
const auth = require("../middleware/auth");
const Product = require("../models/Product");

const router = express.Router();

// All cart routes require auth (per-user cart)
router.use(auth);

// GET /api/cart
router.get("/", async (req, res) => {
  await req.user.populate("cartItems.product");
  res.json({ items: req.user.cartItems });
});

// POST /api/cart
// body: { productId, size, quantity }
router.post("/", async (req, res) => {
  try {
    const { productId, size, quantity = 1 } = req.body;

    if (!productId || !size) {
      return res.status(400).json({ message: "productId and size are required" });
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (!product.sizes.includes(size)) {
      return res.status(400).json({ message: "Invalid size for this product" });
    }

    const existingItem = req.user.cartItems.find(
      (item) => item.product.toString() === productId && item.size === size
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      req.user.cartItems.push({ product: productId, size, quantity });
    }

    await req.user.save();
    await req.user.populate("cartItems.product");
    res.status(201).json({ items: req.user.cartItems });
  } catch (err) {
    console.error("Add to cart error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/cart/:itemId  (update quantity)
router.put("/:itemId", async (req, res) => {
  try {
    const { quantity } = req.body;
    const item = req.user.cartItems.id(req.params.itemId);
    if (!item) return res.status(404).json({ message: "Cart item not found" });

    if (quantity <= 0) {
      item.remove();
    } else {
      item.quantity = quantity;
    }

    await req.user.save();
    await req.user.populate("cartItems.product");
    res.json({ items: req.user.cartItems });
  } catch (err) {
    console.error("Update cart error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/cart/:itemId
router.delete("/:itemId", async (req, res) => {
  try {
    const item = req.user.cartItems.id(req.params.itemId);
    if (!item) return res.status(404).json({ message: "Cart item not found" });

    item.remove();
    await req.user.save();
    await req.user.populate("cartItems.product");
    res.json({ items: req.user.cartItems });
  } catch (err) {
    console.error("Delete cart error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
