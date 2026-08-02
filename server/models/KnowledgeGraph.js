const mongoose = require("mongoose");

const KnowledgeGraphSchema =
  new mongoose.Schema(
    {
      topic: {
        type: String,
        required: true,
        unique: true,
      },

      arena: {
        type: String,
        required: true,
      },

      difficulty: {
        type: String,
        default: "Easy",
      },

      prerequisites: {
        type: [String],
        default: [],
      },

      nextTopics: {
        type: [String],
        default: [],
      },

      estimatedHours: {
        type: Number,
        default: 1,
      },

      interviewImportance: {
        type: Number,
        default: 50,
      },

      companies: {
        type: [String],
        default: [],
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
  "KnowledgeGraph",
  KnowledgeGraphSchema
);