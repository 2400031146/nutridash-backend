const mongoose = require("mongoose");

const FoodEntrySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true },

  // Basic info
  food: { type: String, required: true },
  calories: { type: Number, required: true },
  time: { type: String, required: true },
  date: { type: String, required: true },

  // Macronutrients (grams)
  protein: { type: Number, default: 0 },
  carbohydrates: { type: Number, default: 0 },
  fat: { type: Number, default: 0 },

  // Vitamins (mg)
  vitaminA: { type: Number, default: 0 },
  vitaminC: { type: Number, default: 0 },
  vitaminD: { type: Number, default: 0 },
  vitaminE: { type: Number, default: 0 },
  vitaminK: { type: Number, default: 0 },
});

module.exports = mongoose.model("FoodEntry", FoodEntrySchema);
