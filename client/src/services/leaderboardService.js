const API_URL =
  "http://localhost:5000/api/users";

export const getLeaderboard =
  async () => {
    try {
      const response = await fetch(
        `${API_URL}/leaderboard`
      );

      const data =
        await response.json();

      if (!data.success) {
        return [];
      }

      return data.users;

    } catch (error) {
      console.error(
        "Leaderboard Error:",
        error
      );

      return [];
    }
  };