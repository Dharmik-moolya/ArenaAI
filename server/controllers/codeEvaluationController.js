const evaluateCode = require(
  "../services/aiCodeEvaluator"
);

exports.evaluateSubmission = async (
  req,
  res
) => {
  try {
    const {
      question,
      userCode,
      arena,
    } = req.body;

    if (!question || !userCode) {
      return res.status(400).json({
        success: false,
        message:
          "Question and user code are required.",
      });
    }

    const result =
      await evaluateCode(
        question,
        userCode,
        arena || "coding"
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
        "Code evaluation failed.",
      error: error.message,
    });
  }
};