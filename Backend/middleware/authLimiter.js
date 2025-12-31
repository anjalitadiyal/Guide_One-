const rateLimit = require("express-rate-limit");
const { RedisStore } = require("rate-limit-redis");
const redisClient = require("../config/redisClient");

const authRateLimiter = rateLimit({
    windowMs: 10 * 60 * 1000, // 10 minutes
    max: 5, // 5 attempts

    store: new RedisStore({
        sendCommand: async (...args) => {
            try {
                return await redisClient.sendCommand(args.flat());
            } catch (err) {
                console.error("Redis Rate Limiter Error:", err.message);
                return null;
            }
        }
    }),

    standardHeaders: true,
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many attempts. Please try again after 10 minutes."
    }
});

module.exports = { authRateLimiter };
