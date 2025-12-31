const express = require("express");
const { loginUser, forgotPassword, verifyOtp } = require("../controller/loginController");
const { authRateLimiter } = require("../middleware/authLimiter");

const router = express.Router();

// 👇 THIS LINE creates the endpoint
router.post("/login", authRateLimiter, loginUser);
router.post("/verify-otp", verifyOtp);
router.post("/forgotPassword", authRateLimiter, forgotPassword);

module.exports = router;