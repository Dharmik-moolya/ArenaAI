const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  submitSolution,
} = require("../controllers/submissionController");

/*
====================================
Submit Solution
====================================
*/

router.post(
  "/submit",
  authMiddleware,
  submitSolution
);

module.exports = router;