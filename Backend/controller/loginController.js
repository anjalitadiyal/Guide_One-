const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.loginUser = async (req, res) => {
  try {
    const { mobile, password } = req.body;

  
    const user = await User.findOne({ mobile });
    if (!user) {
      return res.status(404).json({ message: "Mobile number not registered" });
    }

 
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    return res.json({ message: "Login successful" });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error });
  }
};
