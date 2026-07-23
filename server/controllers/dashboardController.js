const User = require("../models/User");

const {
  getDashboardData,
} = require(
  "../services/dashboardEngine"
);

exports.getDashboard = async (
  req,
  res
) => {
  try {
    /*
    ====================================
    Find Logged-in User
    ====================================
    */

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

    /*
    ====================================
    Generate Dashboard Data
    ====================================
    */

    const dashboard =
      getDashboardData(user);

    /*
    ====================================
    Send Response
    ====================================
    */

    return res.status(200).json({
      success: true,
      dashboard,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message:
        "Failed to load dashboard",
      error:
        error.message,
    });
  }
};