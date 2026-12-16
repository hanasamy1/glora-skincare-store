const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true, enum: ["Cleansers", "Serums", "Moisturizers", "Sunscreen"] },
  description: { type: String, required: true },
  image: { type: String, required: true },
  rating: { type: Number, min: 0, max: 5, default: 0 },
  stock: { type: Number, min: 0, default: 0 },
  featured: { type: Boolean, default: false }
}, { timestamps: true });
module.exports = mongoose.model("Product", schema);
