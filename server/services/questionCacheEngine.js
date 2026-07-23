const AIQuestion = require("../models/AIQuestion");

async function getCachedQuestion({
  arena,
  topic,
  difficulty,
  language,
}) {
  const question =
    await AIQuestion.findOne({
      arena,
      topic,
      difficulty,
      language,
    }).sort({
      createdAt: -1,
    });

  return question;
}

module.exports = {
  getCachedQuestion,
};