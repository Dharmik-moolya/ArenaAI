const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const salt = await bcrypt.genSalt(10);

    const hashedPassword = await bcrypt.hash(
      password,
      salt
    );

    const user = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.status(201).json({
      success: true,
      message: "User created successfully",
      token,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,

        xp: user.xp,
        level: user.level,
        rating: user.rating,

        codingSolved:
          user.codingSolved,

        debuggingSolved:
          user.debuggingSolved,

        securitySolved:
          user.securitySolved,

        hintsUsed:
          user.hintsUsed,

        currentStreak:
          user.currentStreak,

        maxStreak:
          user.maxStreak,

        badges:
          user.badges,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const {
      email,
      password,
    } = req.body;

    const user =
      await User.findOne({
        email,
      });

    if (!user) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid email or password",
      });
    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.status(200).json({
      success: true,
      message:
        "Login successful",

      token,

      user: {
        _id: user._id,
        username:
          user.username,

        email:
          user.email,

        xp:
          user.xp,

        level:
          user.level,

        rating:
          user.rating,

        codingSolved:
          user.codingSolved,

        debuggingSolved:
          user.debuggingSolved,

        securitySolved:
          user.securitySolved,

        hintsUsed:
          user.hintsUsed,

        totalSubmissions:
          user.totalSubmissions,

        correctSubmissions:
          user.correctSubmissions,

        currentStreak:
          user.currentStreak,

        maxStreak:
          user.maxStreak,

        badges:
          user.badges,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message:
        error.message,
    });
  }
};

exports.getCurrentUser =
  async (req, res) => {
    res.status(200).json({
      success: true,
      user: req.user,
    });
  };