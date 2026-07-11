const express = require("express");

const router = express.Router();

const protect = require(
  "../middleware/authMiddleware"
);

const {
  changePassword,
  getLeaderboard,
} = require(
  "../controllers/userController"
);

router.put(
  "/change-password",
  protect,
  changePassword
);

router.get(
  "/leaderboard",
  getLeaderboard
);

module.exports = router;