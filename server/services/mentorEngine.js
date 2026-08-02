const generateMentorReport = (user) => {
  const xp = user.xp || 0;

  const level = user.level || 1;

  const coding = user.codingSolved || 0;

  const debugging =
    user.debuggingSolved || 0;

  const security =
    user.securitySolved || 0;

  const total =
    user.totalSubmissions || 0;

  const correct =
    user.correctSubmissions || 0;

  const streak =
    user.currentStreak || 0;

  const hints =
    user.hintsUsed || 0;

  const accuracy =
    total === 0
      ? 0
      : Math.round(
          (correct / total) * 100
        );

  /*
  ============================
  Find Weak Area
  ============================
  */

  const areas = [
    {
      name: "Coding",
      value: coding,
    },

    {
      name: "Debugging",
      value: debugging,
    },

    {
      name: "Security",
      value: security,
    },
  ];

  areas.sort(
    (a, b) => a.value - b.value
  );

  const weakTopic =
    areas[0].name;

  /*
  ============================
  Next Topic
  ============================
  */

  let nextTopic = "";

  switch (weakTopic) {
    case "Coding":
      nextTopic =
        "Arrays & Strings";
      break;

    case "Debugging":
      nextTopic =
        "Logic Errors";
      break;

    case "Security":
      nextTopic =
        "Authentication";
      break;

    default:
      nextTopic =
        "Practice";
  }

  /*
  ============================
  Confidence
  ============================
  */

  let confidence =
    Math.min(
      100,
      Math.round(
        accuracy * 0.7 +
          level * 2 +
          streak
      )
    );

  /*
  ============================
  Interview Readiness
  ============================
  */

  let interviewReadiness =
    Math.min(
      100,
      Math.round(
        xp / 50
      )
    );

  /*
  ============================
  Daily Goal
  ============================
  */

  const dailyGoal =

`Solve

2 ${weakTopic} Challenges

1 AI Revision Question

Maintain your ${streak} day streak.`;

  /*
  ============================
  Summary
  ============================
  */

  const summary =

`Great work!

You are currently Level ${level}.

Your accuracy is ${accuracy}%.

Your weakest area is ${weakTopic}.

Focus there before moving to harder concepts.`;

  return {

    summary,

    weakTopic,

    nextTopic,

    dailyGoal,

    confidence,

    interviewReadiness,

    accuracy,

    xp,

    level,

    streak,

    hints,

  };
};

module.exports =
  generateMentorReport;