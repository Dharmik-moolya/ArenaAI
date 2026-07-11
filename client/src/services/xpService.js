const API_URL = "http://localhost:5000/api/xp";

export const addXP = async (xp, arena) => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      `${API_URL}/add`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify({
          xp,
          arena,
        }),
      }
    );

    const data = await response.json();

    return data;

  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: error.message,
    };
  }
};