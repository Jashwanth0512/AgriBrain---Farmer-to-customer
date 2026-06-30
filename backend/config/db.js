const mongoose = require("mongoose");
const { setDbConnected } = require("../services/userStore");

async function connectDB() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri || mongoUri.includes("<username>") || mongoUri.includes("<password>")) {
    console.warn("MongoDB URI is not configured. Continuing with in-memory auth fallback.");
    setDbConnected(false);
    return;
  }

  mongoose.set("strictQuery", false);

  try {
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB Atlas");
    setDbConnected(true);
  } catch (error) {
    console.warn("MongoDB connection error:", error.message);
    console.warn("Continuing with in-memory auth fallback.");
    setDbConnected(false);
  }
}

module.exports = connectDB;
 