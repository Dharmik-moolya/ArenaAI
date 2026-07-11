const Question = require("../models/Question");

exports.getQuestions = async (req, res) => {
  try {
    const arena = req.params.arena;

    const questions = await Question.find({
      arena,
    });

    res.status(200).json({
      success: true,
      count: questions.length,
      questions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};