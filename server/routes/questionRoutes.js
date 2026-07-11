const express = require("express");

const router = express.Router();

const {
  getQuestions,
} = require(
  "../controllers/questionController"
);

router.get(
  "/:arena",
  getQuestions
);

module.exports = router;