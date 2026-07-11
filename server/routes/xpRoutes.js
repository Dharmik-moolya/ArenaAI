const express = require("express");

const router = express.Router();

const protect = require(
  "../middleware/authMiddleware"
);

const {
  addXP,
} = require(
  "../controllers/xpController"
);

router.post(
  "/add",
  protect,
  addXP
);

module.exports = router;