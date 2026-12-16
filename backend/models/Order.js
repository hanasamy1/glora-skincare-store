const mongoose = require("mongoose");
const item = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  name: String, price: Number,
  quantity: { type: Number, min: 1, required: true }
}, { _id: false });
const schema = new mongoose.Schema({
  customerName: { type: String, required: true },
  email: { type: String, required: true, match: [/^\S+@\S+\.\S+$/, "Invalid email"] },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  items: { type: [item], validate: [a => a.length > 0, "Items cannot be empty"] },
  total: { type: Number, required: true, min: 0 },
  paymentMethod: { type: String, default: "cash" },
  status: { type: String, default: "pending" }
}, { timestamps: true });
module.exports = mongoose.model("Order", schema);
