require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const questionRoutes = require("./routes/questionRoutes");
const aiQuestionRoutes = require("./routes/aiQuestionRoutes");
const codeEvaluationRoutes = require("./routes/codeEvaluationRoutes");
const userProgressRoutes = require("./routes/userProgressRoutes");
const leaderboardRoutes = require("./routes/leaderboardRoutes");
const profileRoutes = require("./routes/profileRoutes");
const codeExecutionRoutes = require("./routes/codeExecutionRoutes");
const doubtRoutes = require("./routes/doubtRoutes");
const submissionRoutes = require("./routes/submissionRoutes");
const mentorRoutes = require("./routes/mentorRoutes");

/*
====================================
NEW DASHBOARD ROUTE
====================================
*/
const dashboardRoutes = require(
  "./routes/dashboardRoutes"
);

const app = express();

/*
====================================
Middleware
====================================
*/

app.use(cors());

app.use(
  express.json({
    limit: "10mb",
  })
);

app.use(
  express.urlencoded({
    extended: true,
  })
);

/*
====================================
Routes
====================================
*/

app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

app.use(
  "/api/questions",
  questionRoutes
);

app.use(
  "/api/ai-question",
  aiQuestionRoutes
);

app.use(
  "/api/evaluation",
  codeEvaluationRoutes
);

app.use(
  "/api/progress",
  userProgressRoutes
);

app.use(
  "/api/leaderboard",
  leaderboardRoutes
);

app.use(
  "/api/profile",
  profileRoutes
);

app.use(
  "/api/code",
  codeExecutionRoutes
);

app.use(
  "/api/doubt",
  doubtRoutes
);

app.use(
  "/api/submission",
  submissionRoutes
);

app.use(
  "/api/mentor",
  mentorRoutes
);

/*
====================================
NEW DASHBOARD API
====================================
*/

app.use(
  "/api/dashboard",
  dashboardRoutes
);

/*
====================================
Health Check
====================================
*/

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message:
      "ArenaAI Backend Running Successfully",
    version: "2.0.0",
  });
});

/*
====================================
404 Handler
====================================
*/

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

/*
====================================
MongoDB Connection
====================================
*/

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log(
      "✅ MongoDB Connected"
    );

    const PORT =
      process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(
        `🚀 Server running on port ${PORT}`
      );
    });
  })
  .catch((error) => {
    console.log(
      "❌ MongoDB Connection Failed"
    );

    console.log(error.message);
  });