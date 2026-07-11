const User = require("../models/User");
const Question = require("../models/Question");

const submitSolution = async (req, res) => {
  try {
    const {
      questionId,
      arena,
      isCorrect,
      xpEarned,
    } = req.body;

    const user = await User.findById(
      req.user._id
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const question =
      await Question.findById(
        questionId
      );

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    if (isCorrect) {
      user.xp += xpEarned;

      user.solvedProblems += 1;

      user.level =
        Math.floor(user.xp / 100) + 1;

      if (arena === "coding") {
        user.codingRating += xpEarned;
      }

      if (arena === "debugging") {
        user.debuggingRating += xpEarned;
      }

      if (arena === "security") {
        user.securityRating += xpEarned;
      }

      user.recentActivity.unshift(
        `Solved ${question.title} (+${xpEarned} XP)`
      );

      if (
        user.recentActivity.length > 20
      ) {
        user.recentActivity.pop();
      }

      await user.save();
    }

    res.status(200).json({
      success: true,
      correct: isCorrect,
      xp: user.xp,
      level: user.level,
      solvedProblems:
        user.solvedProblems,
      codingRating:
        user.codingRating,
      debuggingRating:
        user.debuggingRating,
      securityRating:
        user.securityRating,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  submitSolution,
};