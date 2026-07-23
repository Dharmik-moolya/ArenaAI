const AIQuestion = require("../models/AIQuestion");

async function saveQuestion(question) {
  return await AIQuestion.create(question);
}

module.exports = {
  saveQuestion,
};