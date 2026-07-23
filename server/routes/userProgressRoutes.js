const express = require("express");

const router = express.Router();

const {
  updateProgress,
} = require(
  "../controllers/userProgressController"
);

router.post(
  "/update",
  updateProgress
);

module.exports = router;