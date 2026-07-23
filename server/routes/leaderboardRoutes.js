const express = require("express");

const router = express.Router();

const {
  getLeaderboard,
  getArenaLeaderboard,
} = require(
  "../controllers/leaderboardController"
);

router.get(
  "/",
  getLeaderboard
);

router.get(
  "/:arena",
  getArenaLeaderboard
);

module.exports = router;