require("dotenv").config();
const path = require("path");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Product = require("./models/Product");
const Order = require("./models/Order");

const Content = require("./models/Content");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));

const handle = fn => (req, res, next) => fn(req, res).catch(next);
const notFound = res => res.status(404).json({ error: "Product not found" });
app.param("id", (req, res, next, id) =>
  mongoose.isValidObjectId(id) ? next() : res.status(400).json({ error: "Wrong product id" }));

app.get("/api/products", handle(async (req, res) => {
  const { category, search, featured, sort } = req.query;
  const filter = {};
  if (category) filter.category = String(category);
  if (featured === "true") filter.featured = true;
  if (search) filter.name = new RegExp(String(search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
  const order = { price_asc: { price: 1 }, price_desc: { price: -1 } }[sort] || { _id: 1 };
  res.json(await Product.find(filter).sort(order));
}));
app.get("/api/products/:id", handle(async (req, res) => {
  const product = await Product.findById(req.params.id);
  product ? res.json(product) : notFound(res);
}));
app.post("/api/products", handle(async (req, res) => {
  res.status(201).json(await Product.create(req.body));
}));
app.put("/api/products/:id", handle(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  product ? res.json(product) : notFound(res);
}));
app.delete("/api/products/:id", handle(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  product ? res.json({ message: "Deleted" }) : notFound(res);
}));

app.get("/api/orders", handle(async (req, res) => res.json(await Order.find().sort({ createdAt: -1 }))));
app.post("/api/orders", handle(async (req, res) => res.status(201).json(await Order.create(req.body))));

app.get("/api/content", handle(async (req, res) => {
  const filter = req.query.type ? { type: String(req.query.type) } : {};
  res.json(await Content.find(filter).sort({ _id: 1 }));
}));

app.use("/api", (req, res) => res.status(404).json({ error: "Route not found" }));
app.use((err, req, res, next) => {
  const bad = err.name === "ValidationError" || err.name === "CastError" || err.type === "entity.parse.failed";
  res.status(bad ? 400 : 500).json({ error: err.message });
});

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/glora")
  .then(() => app.listen(PORT, () => console.log(`GLORA on http://localhost:${PORT}`)))
  .catch(err => { console.error("MongoDB error:", err.message); process.exit(1); });
