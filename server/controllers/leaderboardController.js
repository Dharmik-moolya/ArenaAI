const User = require("../models/User");

exports.getLeaderboard = async (
  req,
  res
) => {
  try {
    const leaderboard =
      await User.find({})
        .select(
          "username xp level hiddenRating codingSolved debuggingSolved securitySolved currentStreak maxStreak"
        )
        .sort({
          xp: -1,
          hiddenRating: -1,
        })
        .limit(100);

    res.status(200).json({
      success: true,
      leaderboard,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message:
        "Failed to fetch leaderboard",
    });
  }
};

exports.getArenaLeaderboard =
  async (req, res) => {
    try {
      const arena =
        req.params.arena;

      let sortField = "xp";

      if (arena === "coding") {
        sortField =
          "codingSolved";
      }

      if (
        arena === "debugging"
      ) {
        sortField =
          "debuggingSolved";
      }

      if (
        arena === "security"
      ) {
        sortField =
          "securitySolved";
      }

      const leaderboard =
        await User.find({})
          .select(
            "username xp level codingSolved debuggingSolved securitySolved"
          )
          .sort({
            [sortField]: -1,
          })
          .limit(100);

      res.status(200).json({
        success: true,
        leaderboard,
      });

    } catch (error) {
      console.log(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to fetch arena leaderboard",
      });
    }
  };