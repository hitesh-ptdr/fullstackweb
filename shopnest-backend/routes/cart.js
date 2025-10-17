const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

// Get cart
router.get("/", auth, (req, res) => res.json(req.user.cart || []));

// Add to cart
router.post("/add", auth, async (req, res) => {
  const { id, title, price, images } = req.body;
  if (!id) return res.status(400).json({ message: "Invalid product" });

  const exists = req.user.cart.find(p => p.id === id);
  if (exists) return res.status(400).json({ message: "Already in cart" });

  req.user.cart.push({ id, title, price, images });
  await req.user.save();
  res.json(req.user.cart);
});

// Remove from cart
router.delete("/remove/:id", auth, async (req, res) => {
  req.user.cart = req.user.cart.filter(p => p.id != req.params.id);
  await req.user.save();
  res.json(req.user.cart);
});

module.exports = router;
