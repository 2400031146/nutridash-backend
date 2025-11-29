const express = require("express");
const router = express.Router();
const FoodEntry = require("../models/FoodEntry");

// Add food
router.post("/add", async (req, res) => {
  try {
    const entry = await FoodEntry.create(req.body);
    res.json({ success: true, entry });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get today's meals
router.get("/:userId", async (req, res) => {
  const { userId } = req.params;
  const { date } = req.query;

  const entries = await FoodEntry.find({ userId, date });
  res.json({ success: true, entries });
});

// Delete food
router.delete("/:id", async (req, res) => {
  await FoodEntry.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
