const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    xp: {
      type: Number,
      default: 0,
    },

    level: {
      type: Number,
      default: 1,
    },

    streak: {
      type: Number,
      default: 0,
    },

    solvedProblems: {
      type: Number,
      default: 0,
    },

    codingRating: {
      type: Number,
      default: 0,
    },

    debuggingRating: {
      type: Number,
      default: 0,
    },

    securityRating: {
      type: Number,
      default: 0,
    },

    recentActivity: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "User",
  userSchema
);