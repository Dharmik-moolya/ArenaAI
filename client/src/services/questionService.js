const API_URL =
  "http://localhost:5000/api/questions";

const getToken = () => {
  return localStorage.getItem("token");
};

export const getCodingQuestions =
  async () => {
    try {
      const response = await fetch(
        `${API_URL}/coding`,
        {
          headers: {
            Authorization:
              `Bearer ${getToken()}`,
          },
        }
      );

      const data =
        await response.json();

      return data;

    } catch (error) {
      console.error(error);

      return {
        success: false,
        questions: [],
      };
    }
  };

export const getDebuggingQuestions =
  async () => {
    try {
      const response = await fetch(
        `${API_URL}/debugging`,
        {
          headers: {
            Authorization:
              `Bearer ${getToken()}`,
          },
        }
      );

      const data =
        await response.json();

      return data;

    } catch (error) {
      console.error(error);

      return {
        success: false,
        questions: [],
      };
    }
  };

export const getSecurityQuestions =
  async () => {
    try {
      const response = await fetch(
        `${API_URL}/security`,
        {
          headers: {
            Authorization:
              `Bearer ${getToken()}`,
          },
        }
      );

      const data =
        await response.json();

      return data;

    } catch (error) {
      console.error(error);

      return {
        success: false,
        questions: [],
      };
    }
  };