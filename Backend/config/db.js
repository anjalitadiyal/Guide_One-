const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.log("MongoDB connection failed: Please whitelist your IP in MongoDB Atlas.", error.message);
    // Removed process.exit(1) so the server stays up
  }
};

module.exports = connectDB;
