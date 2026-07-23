const User = require("../models/User");

exports.getProfile = async (req, res) => {
  try {
    const userId = req.params.id;

    // Prevent null or undefined IDs
    if (!userId || userId === "null" || userId === "undefined") {
      return res.status(400).json({
        success: false,
        message: "User ID is missing",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const accuracy =
      user.totalSubmissions === 0
        ? 0
        : Math.round(
            (user.correctSubmissions /
              user.totalSubmissions) *
              100
          );

    res.status(200).json({
      success: true,
      profile: {
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        bio: user.bio,

        xp: user.xp,
        level: user.level,
        rating: user.rating,

        codingSolved: user.codingSolved,
        debuggingSolved: user.debuggingSolved,
        securitySolved: user.securitySolved,

        accuracy: accuracy,

        currentStreak: user.currentStreak,
        bestStreak: user.maxStreak,

        hintsUsed: user.hintsUsed,

        badges: user.badges,

        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};