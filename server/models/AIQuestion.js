const mongoose = require("mongoose");

const aiQuestionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    arena: {
      type: String,
      required: true,
    },

    topic: {
      type: String,
      required: true,
    },

    difficulty: {
      type: String,
      required: true,
    },

    language: {
      type: String,
      default: "JavaScript",
    },

    starterCode: {
      type: String,
      default: "",
    },

    hint: {
      type: String,
      default: "",
    },

    xpReward: {
      type: Number,
      default: 50,
    },

    generatedByAI: {
      type: Boolean,
      default: true,
    },

    totalAttempts: {
      type: Number,
      default: 0,
    },

    totalSolved: {
      type: Number,
      default: 0,
    },

    averageAccuracy: {
      type: Number,
      default: 0,
    },

    averageTime: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "AIQuestion",
  aiQuestionSchema
);