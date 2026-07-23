function getDifficulty(user) {
  const xp = user?.xp || 0;

  const solved =
    (user?.codingSolved || 0) +
    (user?.debuggingSolved || 0) +
    (user?.securitySolved || 0);

  const hints = user?.hintsUsed || 0;

  const accuracy =
    user?.totalSubmissions > 0
      ? (user.correctSubmissions /
          user.totalSubmissions) *
        100
      : 100;

  /*
  =====================================
  AI Difficulty Engine
  =====================================
  */

  if (
    xp < 100 &&
    solved < 5
  ) {
    return "Easy";
  }

  if (
    xp < 300 &&
    accuracy >= 60
  ) {
    return "Easy";
  }

  if (
    xp < 800 &&
    accuracy >= 70
  ) {
    return "Medium";
  }

  if (
    xp < 1500 &&
    accuracy >= 80
  ) {
    return "Hard";
  }

  if (
    xp >= 1500 &&
    accuracy >= 90 &&
    hints < 10
  ) {
    return "Expert";
  }

  return "Medium";
}

module.exports = getDifficulty;