const express = require("express");

const router = express.Router();

const {
  evaluateSubmission,
} = require(
  "../controllers/codeEvaluationController"
);

router.post(
  "/submit",
  evaluateSubmission
);

module.exports = router;