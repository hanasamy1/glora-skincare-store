const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  type: { type: String, required: true, enum: ["feature", "faq", "testimonial"] },
  title: { type: String, required: true },
  text: { type: String, required: true },
  subtitle: String,
  image: String,
  rating: { type: Number, min: 0, max: 5 }
});
module.exports = mongoose.model("Content", schema);
