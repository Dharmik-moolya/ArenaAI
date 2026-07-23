const User = require("../models/User");
const AIQuestion = require("../models/AIQuestion");

const generateQuestion = require(
  "../services/aiQuestionGenerator"
);

const buildPrompt = require(
  "../services/promptBuilder"
);

const getDifficulty = require(
  "../services/difficultyEngine"
);

const {
  topics,
  getRandomTopic,
} = require(
  "../services/topicEngine"
);

const {
  getRecommendedTopic,
} = require(
  "../services/recommendationEngine"
);

exports.generateAIQuestion = async (
  req,
  res
) => {
  try {
    /*
    ====================================
    Arena
    ====================================
    */

    const arena =
      req.query.type || "coding";

    /*
    ====================================
    Programming Language
    ====================================
    */

    const language =
      req.query.language ||
      "javascript";

    /*
    ====================================
    User
    ====================================
    */

    let user = null;

    if (req.user) {
      user = await User.findById(
        req.user._id
      );
    }

    /*
    ====================================
    Guest User Defaults
    ====================================
    */

    if (!user) {
      user = {
        xp: 0,
        level: 1,
        codingSolved: 0,
        debuggingSolved: 0,
        securitySolved: 0,
        hintsUsed: 0,
        totalSubmissions: 0,
        correctSubmissions: 0,
      };
    }

    /*
    ====================================
    Difficulty Engine
    ====================================
    */

    const difficulty =
      getDifficulty(user);

    /*
    ====================================
    Topic Recommendation
    ====================================
    */

    let topic;

    if (req.user) {
      topic =
        await getRecommendedTopic(
          user._id,
          arena,
          topics[arena]
        );
    } else {
      topic =
        getRandomTopic(arena);
    }

    /*
    ====================================
    Prompt Builder
    ====================================
    */

    const prompt =
      buildPrompt({
        arena,
        topic,
        difficulty,
        language,
        xp: user.xp,
        level: user.level,
      });

    /*
    ====================================
    Generate AI Question
    ====================================
    */

    const question =
      await generateQuestion(
        prompt
      );

    question.arena = arena;
    question.topic = topic;
    question.difficulty =
      difficulty;
    question.language =
      language;

    /*
    ====================================
    Save Question
    ====================================
    */

    const savedQuestion =
      await AIQuestion.create({
        title:
          question.title,
        description:
          question.description,
        arena,
        topic,
        difficulty,
        language,
        starterCode:
          question.starterCode ||
          "",
        hint:
          question.hint ||
          "",
        xpReward:
          question.xpReward ||
          50,
      });

    /*
    ====================================
    Return MongoDB ID
    ====================================
    */

    question._id =
      savedQuestion._id;

    res.status(200).json({
      success: true,

      question,

      meta: {
        arena,
        topic,
        difficulty,
        language,
      },
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message:
        "Failed to generate AI question",
      error:
        error.message,
    });
  }
};