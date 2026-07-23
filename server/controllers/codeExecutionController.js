const executeCode = require(
  "../services/codeExecutor"
);

exports.runCode = async (
  req,
  res
) => {
  try {
    const {
      code,
      language,
      testCases,
    } = req.body;

    if (!code) {
      return res.status(400).json({
        success: false,
        message:
          "Code is required.",
      });
    }

    const result =
      await executeCode(
        code,
        language || "javascript",
        testCases || []
      );

    res.status(200).json({
      success: true,
      result,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message:
        "Code execution failed.",
      error: error.message,
    });
  }
};