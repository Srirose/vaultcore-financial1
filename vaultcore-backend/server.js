const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/vaultcore")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));


app.use("/api/auth", authRoutes);

app.listen(8080, () => {
  console.log("Server running on port 8080");
});

const transactionRoutes = require("./routes/transaction");

app.use("/api/transactions", transactionRoutes);

