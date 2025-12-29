const express = require("express");
const { registerUser } = require("../controller/registration");

const router = express.Router();


// 👇 THIS LINE creates the endpoint
router.post("/register", registerUser);

module.exports = router;
