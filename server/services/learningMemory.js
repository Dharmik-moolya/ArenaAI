const UserLearningProfile = require(
  "../models/UserLearningProfile"
);

/*
=====================================
Get or Create Learning Profile
=====================================
*/

const getMemory = async (userId) => {
  let profile =
    await UserLearningProfile.findOne({
      user: userId,
    });

  if (!profile) {
    profile =
      await UserLearningProfile.create({
        user: userId,
      });
  }

  return profile;
};

/*
=====================================
Add Solved Question
=====================================
*/

const addSolvedQuestion = async (
  userId,
  topic
) => {
  const profile =
    await getMemory(userId);

  if (
    !profile.solvedQuestions.includes(topic)
  ) {
    profile.solvedQuestions.push(topic);
  }

  profile.failedQuestions =
    profile.failedQuestions.filter(
      (t) => t !== topic
    );

  if (
    !profile.strongTopics.includes(topic)
  ) {
    profile.strongTopics.push(topic);
  }

  profile.weakTopics =
    profile.weakTopics.filter(
      (t) => t !== topic
    );

  await profile.save();

  return profile;
};

/*
=====================================
Add Failed Question
=====================================
*/

const addFailedQuestion = async (
  userId,
  topic
) => {
  const profile =
    await getMemory(userId);

  profile.failedQuestions.push(topic);

  if (
    !profile.weakTopics.includes(topic)
  ) {
    profile.weakTopics.push(topic);
  }

  await profile.save();

  return profile;
};

/*
=====================================
Update Preferred Language
=====================================
*/

const updateLanguage = async (
  userId,
  language
) => {
  const profile =
    await getMemory(userId);

  profile.preferredLanguage =
    language;

  await profile.save();

  return profile;
};

/*
=====================================
Update Study Plan
=====================================
*/

const updateStudyPlan = async (
  userId,
  plan
) => {
  const profile =
    await getMemory(userId);

  profile.currentStudyPlan =
    plan;

  await profile.save();

  return profile;
};

/*
=====================================
Update AI Scores
=====================================
*/

const updateScores = async (
  userId,
  confidence,
  interviewReadiness
) => {
  const profile =
    await getMemory(userId);

  profile.confidence =
    confidence;

  profile.interviewReadiness =
    interviewReadiness;

  await profile.save();

  return profile;
};

module.exports = {
  getMemory,
  addSolvedQuestion,
  addFailedQuestion,
  updateLanguage,
  updateStudyPlan,
  updateScores,
};