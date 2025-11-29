const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// ROUTES — VERY IMPORTANT
app.use("/auth", require("./routes/auth"));
app.use("/food", require("./routes/food"));  // <-- FIXED

mongoose.connect("mongodb+srv://sssbnr2007:yuva2007@hackthon.eibbfrp.mongodb.net/nutridash")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
