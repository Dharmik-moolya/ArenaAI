const User = require("../models/User");

const generateQuestion = require("../services/aiQuestionGenerator");
const buildPrompt = require("../services/promptBuilder");
const getDifficulty = require("../services/difficultyEngine");

const {
  topics,
  getRandomTopic,
} = require("../services/topicEngine");

const {
  getRecommendedTopic,
} = require("../services/recommendationEngine");

const {
  getCachedQuestion,
} = require("../services/questionCacheEngine");

const {
  saveQuestion,
} = require("../services/questionSaver");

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
    Language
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
    Difficulty
    ====================================
    */

    const difficulty =
      getDifficulty(user);

    /*
    ====================================
    Topic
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
    CACHE CHECK
    ====================================
    */

    const cachedQuestion =
      await getCachedQuestion({
        arena,
        topic,
        difficulty,
        language,
      });

    if (cachedQuestion) {
      return res.status(200).json({
        success: true,
        question: cachedQuestion,
        cached: true,
        meta: {
          arena,
          topic,
          difficulty,
          language,
        },
      });
    }

    /*
    ====================================
    Build Prompt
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
    Generate Question
    ====================================
    */

    const question =
      await generateQuestion(
        prompt
      );

    question.arena = arena;
    question.topic = topic;
    question.language =
      language;
    question.difficulty =
      difficulty;

    /*
    ====================================
    Save Question
    ====================================
    */

    const savedQuestion =
      await saveQuestion({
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

    question._id =
      savedQuestion._id;

    /*
    ====================================
    Response
    ====================================
    */

    return res.status(200).json({
      success: true,
      question,
      cached: false,
      meta: {
        arena,
        topic,
        difficulty,
        language,
      },
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message:
        "Failed to generate AI question",
      error:
        error.message,
    });
  }
};