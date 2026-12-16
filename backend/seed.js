require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");
const products = require("./data");
const Content = require("./models/Content");
const content = require("./content");
async function seed() {
  await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/glora");
  await Product.deleteMany({});
  const added = await Product.insertMany(products);
  console.log(`Inserted ${added.length} products`);
  await Content.deleteMany({});
  await Content.insertMany(content);
  await mongoose.disconnect();
}
seed().catch(err => { console.error(err.message); process.exit(1); });
