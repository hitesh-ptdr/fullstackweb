const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

// Get wishlist
router.get("/", auth, (req, res) => {
  res.json(req.user.wishlist || []);
});

// Add to wishlist
router.post("/add", auth, async (req, res) => {
  const { id, title, price, images, image } = req.body;

  if (!id) return res.status(400).json({ message: "Invalid product" });

  const exists = req.user.wishlist.find(p => p.id === id);
  if (exists) return res.status(400).json({ message: "Already in wishlist" });

  // Make sure images is an array for frontend compatibility
  const imagesArray = images && images.length > 0 ? images : image ? [image] : ["https://via.placeholder.com/250"];

  req.user.wishlist.push({ id, title, price, images: imagesArray });
  await req.user.save();

  res.json(req.user.wishlist);
});

// Remove from wishlist
router.delete("/remove/:id", auth, async (req, res) => {
  req.user.wishlist = req.user.wishlist.filter(p => p.id != req.params.id);
  await req.user.save();
  res.json(req.user.wishlist);
});

module.exports = router;

