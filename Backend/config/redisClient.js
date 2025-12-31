const { createClient } = require("redis");

const redisClient = createClient({
    url: process.env.REDIS_URL
});

(async () => {
    try {
        await redisClient.connect();
    } catch (err) {
        console.error("Failed to connect Redis:", err);
    }
})();

module.exports = redisClient;
