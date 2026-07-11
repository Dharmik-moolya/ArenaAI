const API_URL =
  "http://localhost:5000/api/submission";

export const submitSolution = async (
  questionId,
  arena,
  isCorrect,
  xpEarned
) => {
  try {
    const token =
      localStorage.getItem("token");

    const response = await fetch(
      `${API_URL}/submit`,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",

          Authorization:
            `Bearer ${token}`,
        },

        body: JSON.stringify({
          questionId,
          arena,
          isCorrect,
          xpEarned,
        }),
      }
    );

    const data =
      await response.json();

    return data;

  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: error.message,
    };
  }
};