const User = require("../models/User");
const bcrypt = require("bcryptjs");
const { generateOtp, getOtpExpiry } = require("../utils/otp");

exports.loginUser = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    //  Find user by email OR mobile
    const user = await User.findOne({
      $or: [
        { email: identifier },
        { mobile: identifier }
      ]
    });

    if (!user) {
      return res.status(404).json({
        message: "User not registered"
      });
    }

    //  Password check
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Incorrect password"
      });
    }

    // Success
    return res.json({
      message: "Login successful",
      userId: user._id
    });

  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error
    });
  }
};







exports.forgotPassword = async (req, res) => {
  try {
    const { identifier } = req.body;

    // Validate input
    if (!identifier) {
      return res.status(400).json({
        message: "Email or mobile is required"
      });
    }

    // Find user by email OR mobile
    const user = await User.findOne({
      $or: [{ email: identifier }, { mobile: identifier }]
    });

    if (!user) {
      return res.status(404).json({
        message: "User not registered"
      });
    }

    // Generate OTP
    const otp = generateOtp();

    // Save OTP & expiry
    user.resetOtp = otp;
    user.resetOtpExpiry = getOtpExpiry();
    await user.save();

    // TEMP: for testing only
    console.log("Forgot Password OTP:", otp);

    // Send response
    return res.json({
      message: "OTP sent successfully"
    });

  } catch (error) {
    return res.status(500).json({
      message: "Server error"
    });
  }
};








exports.verifyOtp = async (req, res) => {
  try {
    const { identifier, otp } = req.body;

    // 1Validate input
    if (!identifier || !otp) {
      return res.status(400).json({
        message: "Identifier and OTP are required"
      });
    }

    // Find user by email OR mobile
    const user = await User.findOne({
      $or: [{ email: identifier }, { mobile: identifier }]
    });

    //  Check OTP & expiry
    if (
      !user ||
      user.resetOtp !== otp ||
      user.resetOtpExpiry < Date.now()
    ) {
      return res.status(400).json({
        message: "Invalid or expired OTP"
      });
    }

    // OTP verified successfully
    return res.json({
      message: "OTP verified successfully"
    });

  } catch (error) {
    return res.status(500).json({
      message: "Server error"
    });
  }
};