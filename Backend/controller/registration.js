const bcrypt = require("bcryptjs");
const User = require("../models/User");

const registerUser = async (req, res) => {
  try {
    const { fullName, email, mobile, password, role } = req.body;

   
    if (!fullName || !email || !mobile || !password || !role) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!["guide", "traveler"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    const existingUser = await User.findOne({
      $or: [{ email }, { mobile }]
    });

    if (existingUser) {
      return res.status(409).json({
        message: "User already registered. Please login."
      });
    }


    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

  
    const newUser = new User({
      fullName,
      email,
      mobile,
      password: hashedPassword,
      role,
    });

    await newUser.save();


    return res.status(201).json({
      message: "Registration successful",
    });

  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({
      message: "Server error. Please try again.",
    });
  }
};

module.exports = { registerUser };
