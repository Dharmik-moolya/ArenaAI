const User = require("../models/User");

const addXP = async (req, res) => {
  try {
    const { xp, arena } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.xp += xp;
    user.solvedProblems += 1;

    if (arena === "coding") {
      user.codingRating += xp;
    }

    if (arena === "debugging") {
      user.debuggingRating += xp;
    }

    if (arena === "security") {
      user.securityRating += xp;
    }

    user.level = Math.floor(user.xp / 100) + 1;

    user.recentActivity.unshift(
      `Solved ${arena} challenge (+${xp} XP)`
    );

    if (user.recentActivity.length > 20) {
      user.recentActivity.pop();
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: "XP added successfully",
      user: {
        xp: user.xp,
        level: user.level,
        solvedProblems: user.solvedProblems,
        codingRating: user.codingRating,
        debuggingRating: user.debuggingRating,
        securityRating: user.securityRating,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addXP,
};