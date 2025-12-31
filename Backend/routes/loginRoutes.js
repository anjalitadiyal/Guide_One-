const express = require("express");
const { loginUser, forgotPassword, verifyOtp } = require("../controller/loginController");
const { loginRateLimiter } = require("../middleware/LoginRateLimiter");

const router = express.Router();

// 👇 THIS LINE creates the endpoint
router.post("/login", loginRateLimiter, loginUser);
router.post("/verify-otp", verifyOtp);
router.post("/forgotPassword", forgotPassword);

module.exports = router;