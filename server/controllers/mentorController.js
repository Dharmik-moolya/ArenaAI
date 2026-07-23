const User = require("../models/User");

const {
  getMentorAdvice,
} = require("../services/mentorEngine");

exports.getMentor = async (
  req,
  res
) => {
  try {
    const user =
      await User.findById(
        req.user._id
      );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const mentor =
      getMentorAdvice(user);

    return res.status(200).json({
      success: true,
      mentor,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message:
        "Failed to load mentor",
      error:
        error.message,
    });
  }
};