const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

const authroutes = require("./routes/authRoutes");
const excelRoutes = require("./routes/excelRoutes"); // ✅ Import excel routes

dotenv.config();
const app = express();

app.use(cors({
  origin: "http://localhost:5173",  // allow frontend
  credentials: true,
}));
app.use(express.json());

// Routes
app.use("/api/auth", authroutes);
app.use("/api/excel", excelRoutes); // ✅ Mount excel routes

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Simple route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Logger Middleware
const logger = (req, res, next) => {
  console.log(`${req.method} request to ${req.url}`);
  next();
};
app.use(logger);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
