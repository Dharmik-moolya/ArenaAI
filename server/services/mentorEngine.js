function getMentorAdvice(user) {
  let recommendation = "";
  let estimatedXP = 50;

  /*
  =====================================
  Difficulty Recommendation
  =====================================
  */

  if (user.level <= 3) {
    recommendation =
      "Practice Arrays and Strings today.";
    estimatedXP = 50;
  }

  else if (user.level <= 6) {
    recommendation =
      "Try Hash Maps or Sliding Window.";
    estimatedXP = 80;
  }

  else if (user.level <= 10) {
    recommendation =
      "Focus on Trees and Graphs.";
    estimatedXP = 120;
  }

  else {
    recommendation =
      "Challenge yourself with Dynamic Programming.";
    estimatedXP = 200;
  }

  return {
    greeting:
      "Welcome back!",
    recommendation,
    estimatedXP,
    currentLevel:
      user.level,
    currentXP:
      user.xp,
    streak:
      user.currentStreak,
  };
}

module.exports = {
  getMentorAdvice,
};