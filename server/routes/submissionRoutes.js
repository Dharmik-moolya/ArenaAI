const express = require("express");

console.log("✅ Submission routes loaded");

const router = express.Router();

const protect = require(
  "../middleware/authMiddleware"
);

const {
  submitSolution,
} = require(
  "../controllers/submissionController"
);

router.post(
  "/submit",
  protect,
  submitSolution
);

module.exports = router;