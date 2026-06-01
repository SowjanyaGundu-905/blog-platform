const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// load env variables
dotenv.config();

// connect database
connectDB();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// ================= ROUTES =================
const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const commentRoutes = require("./routes/commentRoutes");

// auth routes
app.use("/api/auth", authRoutes);

// blog post routes
app.use("/api/posts", postRoutes);

// comment routes
app.use("/api/comments", commentRoutes);

// ================= TEST ROUTE =================
app.get("/", (req, res) => {
  res.send("Blog API Running");
});

// ================= START SERVER =================
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});