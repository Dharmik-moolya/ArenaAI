const express = require("express");

const router = express.Router();

const {
  getMentorReport,
} = require(
  "../controllers/mentorController"
);

const authMiddleware = require(
  "../middleware/authMiddleware"
);

/*
=====================================
AI Mentor Route
=====================================
*/

router.get(
  "/",
  authMiddleware,
  getMentorReport
);

module.exports = router;