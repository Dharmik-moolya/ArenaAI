const User = require("../models/User");
const UserQuestion = require("../models/UserQuestion");

const submitSolution = async (req, res) => {
  try {
    const {
      arena,
      isCorrect,
      questionId,
      topic,
      difficulty,
      hintsUsed = 0,
      timeTaken = 0,
    } = req.body;

    console.log("Submission Body:", req.body);
    
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    /*
    ====================================
    Total Submission
    ====================================
    */

    user.totalSubmissions += 1;

    let earnedXP = 0;

    /*
    ====================================
    Correct Solution
    ====================================
    */

    if (isCorrect) {
      earnedXP = 50;

      user.correctSubmissions += 1;

      user.xp += earnedXP;

      /*
      ====================================
      Arena Statistics
      ====================================
      */

      if (arena === "coding") {
        user.codingSolved += 1;
      }

      if (arena === "debugging") {
        user.debuggingSolved += 1;
      }

      if (arena === "security") {
        user.securitySolved += 1;
      }

      /*
      ====================================
      Level System
      ====================================
      */

      user.level =
        Math.floor(user.xp / 100) + 1;

      /*
      ====================================
      Streak System
      ====================================
      */

      const today = new Date();

      if (!user.lastSolvedDate) {
        user.currentStreak = 1;
      } else {
        const diff = Math.floor(
          (today - new Date(user.lastSolvedDate)) /
          (1000 * 60 * 60 * 24)
        );

        if (diff === 1) {
          user.currentStreak += 1;
        }

        if (diff > 1) {
          user.currentStreak = 1;
        }
      }

      user.lastSolvedDate = today;

      if (
        user.currentStreak >
        user.maxStreak
      ) {
        user.maxStreak =
          user.currentStreak;
      }

      /*
      ====================================
      Save Question Memory
      ====================================
      */

      if (questionId) {
        const alreadySolved =
          await UserQuestion.findOne({
            user: user._id,
            questionId,
          });

        if (!alreadySolved) {
          await UserQuestion.create({
            user: user._id,
            questionId,
            arena,
            topic: topic || "General",
            difficulty:
              difficulty || "Medium",
            solved: true,
            attempts: 1,
            hintsUsed,
            timeTaken,
            accuracy: 100,
          });
        } else {
          alreadySolved.attempts += 1;
          alreadySolved.solved = true;
          alreadySolved.hintsUsed =
            hintsUsed;
          alreadySolved.timeTaken =
            timeTaken;
          alreadySolved.accuracy = 100;

          await alreadySolved.save();
        }
      }
    }

    await user.save();

    return res.status(200).json({
      success: true,

      earnedXP,

      xp: user.xp,

      level: user.level,

      codingSolved:
        user.codingSolved,

      debuggingSolved:
        user.debuggingSolved,

      securitySolved:
        user.securitySolved,

      streak:
        user.currentStreak,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "XP update failed",
      error: error.message,
    });
  }
};

module.exports = {
  submitSolution,
};