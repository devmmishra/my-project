const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

/* MongoDB Connection */
mongoose.connect("mongodb://127.0.0.1:27017/sellerDB")
.then(() => console.log("Database Connected"))
.catch(err => console.log(err));

/* Seller Schema */
const sellerSchema = new mongoose.Schema({
  name: String,
  email: String,
  kyc: String
});

const Seller = mongoose.model("Seller", sellerSchema);

/* GET Sellers */
app.get("/sellers", async (req, res) => {
  const sellers = await Seller.find();
  res.json(sellers);
});

/* ADD Seller */
app.post("/sellers", async (req, res) => {
  const seller = new Seller(req.body);
  await seller.save();
  res.json(seller);
});

/* DELETE Seller */
app.delete("/sellers/:id", async (req, res) => {
  await Seller.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

/* UPDATE Seller */
app.put("/sellers/:id", async (req, res) => {
  const updated = await Seller.findByIdAndUpdate(req.params.id, req.body);
  res.json(updated);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});