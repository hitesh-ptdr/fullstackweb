const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

// Get user profile
router.get("/profile", auth, (req, res) => {
  const { _id, name, email, cart, wishlist } = req.user;
  res.json({ id: _id, name, email, cart, wishlist });
});

module.exports = router;
