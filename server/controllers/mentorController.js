const User = require("../models/User");

const generateMentorReport = require(
  "../services/mentorEngine"
);

const getMentorReport = async (
  req,
  res
) => {
  try {
    /*
    =============================
    Find User
    =============================
    */

    const user = await User.findById(
      req.user._id
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    /*
    =============================
    Generate AI Mentor Report
    =============================
    */

    const report =
      generateMentorReport(user);

    /*
    =============================
    Response
    =============================
    */

    return res.status(200).json({
      success: true,
      mentor: report,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message:
        "Failed to generate mentor report.",
      error: error.message,
    });
  }
};

module.exports = {
  getMentorReport,
};