const express = require("express");

const router = express.Router();

const protect = require(
  "../middleware/authMiddleware"
);

const {
  getMentor,
} = require(
  "../controllers/mentorController"
);

router.get(
  "/",
  protect,
  getMentor
);

module.exports = router;