function getDashboardData(user) {
  const xpForNextLevel =
    user.level * 100;

  const currentLevelXP =
    user.xp - (user.level - 1) * 100;

  const progress =
    Math.min(
      Math.round(
        (currentLevelXP / 100) * 100
      ),
      100
    );

  const totalSolved =
    user.codingSolved +
    user.debuggingSolved +
    user.securitySolved;

  return {
    user: {
      username: user.username,
      avatar: user.avatar,
      level: user.level,
      xp: user.xp,
      streak: user.currentStreak,
    },

    progress: {
      currentXP:
        currentLevelXP,
      requiredXP: 100,
      percentage:
        progress,
    },

    solved: {
      coding:
        user.codingSolved,
      debugging:
        user.debuggingSolved,
      security:
        user.securitySolved,
      total: totalSolved,
    },

    stats: {
      submissions:
        user.totalSubmissions,
      correct:
        user.correctSubmissions,
      accuracy:
        user.totalSubmissions === 0
          ? 0
          : Math.round(
              (user.correctSubmissions /
                user.totalSubmissions) *
                100
            ),
    },

    greeting:
      `Welcome back ${user.username}!`,
  };
}

module.exports = {
  getDashboardData,
};