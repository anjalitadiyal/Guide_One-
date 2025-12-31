const express = require("express");
const { registerUser } = require("../controller/registration");
const { authRateLimiter } = require("../middleware/authLimiter")

const router = express.Router();


// 👇 THIS LINE creates the endpoint
router.post("/register", authRateLimiter, registerUser);

module.exports = router;
