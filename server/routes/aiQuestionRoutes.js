const express = require("express");

const router = express.Router();

const {
  generateAIQuestion,
} = require(
  "../controllers/aiQuestionController"
);

router.get(
  "/generate",
  generateAIQuestion
);

module.exports = router;