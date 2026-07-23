const axios = require("axios");

const executeCode = async (
  code,
  language = "javascript",
  testCases = []
) => {
  try {
    const languageMap = {
      javascript: {
        language: "javascript",
        version: "18.15.0",
      },

      python: {
        language: "python",
        version: "3.10.0",
      },

      cpp: {
        language: "c++",
        version: "10.2.0",
      },

      java: {
        language: "java",
        version: "15.0.2",
      },
    };

    const selected =
      languageMap[language] ||
      languageMap.javascript;

    const response = await axios.post(
      "https://emkc.org/api/v2/piston/execute",
      {
        language: selected.language,
        version: selected.version,

        files: [
          {
            content: code,
          },
        ],

        stdin:
          testCases.length > 0
            ? testCases.join("\n")
            : "",
      }
    );

    return {
      success: true,

      output:
        response.data.run.stdout,

      error:
        response.data.run.stderr,

      compileOutput:
        response.data.compile
          ?.stderr || "",

      executionTime:
        response.data.run.time,

      memory:
        response.data.run.memory,
    };
  } catch (error) {
    return {
      success: false,

      error:
        error.response?.data ||
        error.message,
    };
  }
};

module.exports = executeCode;