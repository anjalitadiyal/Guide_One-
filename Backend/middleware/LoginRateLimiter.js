const rateLimit = require("express-rate-limit");
const { RedisStore } = require("rate-limit-redis");
const redisClient = require("../config/redisClient");

const loginRateLimiter = rateLimit({
    windowMs: 10 * 60 * 1000, // 10 minutes
    max: 5, // 5 login attempts

    store: new RedisStore({
        sendCommand: async (...args) => {
            try {
                // Ensure arguments are flattened and handle connection
                return await redisClient.sendCommand(args.flat());
            } catch (err) {
                console.error("Redis Rate Limiter Error:", err.message);
                return null; // Fallback so server doesn't crash on login
            }
        }
    }),

    standardHeaders: true,
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many login attempts. Please try again after 10 minutes."
    }
});

module.exports = { loginRateLimiter };
