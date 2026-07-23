const User = require("../models/User");

exports.updateProgress = async (
  req,
  res
) => {
  try {
    const {
      userId,
      arena,
      xpEarned,
      correct,
      usedHint,
    } = req.body;

    const user =
      await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.xp += xpEarned || 0;

    user.level =
      Math.floor(user.xp / 500) + 1;

    user.totalSubmissions += 1;

    if (correct) {
      user.correctSubmissions += 1;

      user.currentStreak += 1;

      if (
        user.currentStreak >
        user.maxStreak
      ) {
        user.maxStreak =
          user.currentStreak;
      }

      if (arena === "coding") {
        user.codingSolved += 1;
        user.hiddenRating += 25;
      }

      if (
        arena === "debugging"
      ) {
        user.debuggingSolved += 1;
        user.hiddenRating += 25;
      }

      if (
        arena === "security"
      ) {
        user.securitySolved += 1;
        user.hiddenRating += 25;
      }
    } else {
      user.currentStreak = 0;
      user.hiddenRating -= 10;
    }

    if (usedHint) {
      user.hintsUsed += 1;
      user.hiddenRating -= 5;
    }

    if (
      user.hiddenRating < 500
    ) {
      user.hiddenRating = 500;
    }

    await user.save();

    res.status(200).json({
      success: true,
      xp: user.xp,
      level: user.level,
      hiddenRating:
        user.hiddenRating,
      streak:
        user.currentStreak,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message:
        "Failed to update progress",
    });
  }
};