const express = require("express");
const { loginUser, forgotPassword, verifyOtp } = require("../controller/loginController");

const router = express.Router();

// 👇 THIS LINE creates the endpoint
router.post("/login", loginUser);
router.post("/verify-otp", verifyOtp);
router.post("/forgotPassword", forgotPassword);

module.exports = router;