const mongoose = require("mongoose");

const UserLearningProfileSchema =
  new mongoose.Schema(
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true,
      },

      weakTopics: {
        type: [String],
        default: [],
      },

      strongTopics: {
        type: [String],
        default: [],
      },

      recentQuestions: {
        type: [String],
        default: [],
      },

      solvedQuestions: {
        type: [String],
        default: [],
      },

      failedQuestions: {
        type: [String],
        default: [],
      },

      preferredLanguage: {
        type: String,
        default: "javascript",
      },

      averageSolveTime: {
        type: Number,
        default: 0,
      },

      averageHints: {
        type: Number,
        default: 0,
      },

      currentStudyPlan: {
        type: [String],
        default: [],
      },

      interviewReadiness: {
        type: Number,
        default: 0,
      },

      confidence: {
        type: Number,
        default: 0,
      },

      lastMentorMessage: {
        type: String,
        default: "",
      },
    },
    {
      timestamps: true,
    }
  );

module.exports = mongoose.model(
  "UserLearningProfile",
  UserLearningProfileSchema
);