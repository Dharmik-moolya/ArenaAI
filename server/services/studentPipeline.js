const reviewCode = require("./aiCodeReviewer");

const generateMentorReport = require("./mentorEngine");

const createStudyPlan = require("./studyPlanner");

const {
  getMemory,
  addSolvedQuestion,
  addFailedQuestion,
  updateScores,
} = require("./learningMemory");

const processSubmission = async ({
  user,
  question,
  userCode,
  language,
  evaluation,
}) => {
  /*
  ====================================
  AI Code Review
  ====================================
  */

  const review =
    await reviewCode({
      question,
      userCode,
      language,
    });

  /*
  ====================================
  Learning Memory
  ====================================
  */

  let memory =
    await getMemory(user._id);

  if (evaluation.correct) {
    memory =
      await addSolvedQuestion(
        user._id,
        question.topic
      );
  } else {
    memory =
      await addFailedQuestion(
        user._id,
        question.topic
      );
  }

  /*
  ====================================
  Study Plan
  ====================================
  */

  const studyPlan =
    createStudyPlan(memory);

  /*
  ====================================
  Mentor
  ====================================
  */

  const mentor =
    generateMentorReport(user);

  /*
  ====================================
  Update Scores
  ====================================
  */

  await updateScores(
    user._id,
    mentor.confidence,
    mentor.interviewReadiness
  );

  /*
  ====================================
  Final Response
  ====================================
  */

  return {
    correct:
      evaluation.correct,

    earnedXP:
      evaluation.correct
        ? 50
        : 0,

    review,

    mentor,

    studyPlan,

    memory,
  };
};

module.exports =
  processSubmission;