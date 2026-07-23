const UserQuestion = require("../models/UserQuestion");

async function getRecommendedTopic(
  userId,
  arena,
  topics
) {
  const solved =
    await UserQuestion.find({
      user: userId,
      arena,
      solved: true,
    });

  const solvedTopics =
    solved.map((item) => item.topic);

  const availableTopics =
    topics.filter(
      (topic) =>
        !solvedTopics.includes(topic)
    );

  /*
  ===============================
  If everything solved,
  start again randomly
  ===============================
  */

  if (availableTopics.length === 0) {
    return topics[
      Math.floor(
        Math.random() *
          topics.length
      )
    ];
  }

  return availableTopics[
    Math.floor(
      Math.random() *
        availableTopics.length
    )
  ];
}

module.exports = {
  getRecommendedTopic,
};