const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

/* ---------------- Middleware ---------------- */

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ---------------- Route Imports ---------------- */

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const questionRoutes = require("./routes/questionRoutes");
const xpRoutes = require("./routes/xpRoutes");
const submissionRoutes = require("./routes/submissionRoutes");

/* ---------------- Health Check ---------------- */

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "DevArena Backend Running 🚀",
    version: "1.0.0",
  });
});

/* ---------------- API Routes ---------------- */

app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

app.use("/api/questions", questionRoutes);

app.use("/api/xp", xpRoutes);

app.use("/api/submission", submissionRoutes);

/* ---------------- 404 Handler ---------------- */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

/* ---------------- Global Error Handler ---------------- */

app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
});

/* ---------------- Server Start ---------------- */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `🚀 DevArena server running on port ${PORT}`
  );
});