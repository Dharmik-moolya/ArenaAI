const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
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
      enum: ["coding", "debugging", "security"],
      required: true,
    },

    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard", "expert"],
      default: "easy",
    },

    starterCode: {
      type: String,
      default: "",
    },

    solution: {
      type: String,
      default: "",
    },

    testCases: [
      {
        input: String,
        output: String,
      },
    ],

    xpReward: {
      type: Number,
      default: 10,
    },

    minimumRating: {
      type: Number,
      default: 0,
    },

    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Question",
  questionSchema
);