import mongoose from "mongoose";

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.log("MongoDB connection deferred.");
      return false;
    }

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000
    });

    console.log("MongoDB connected successfully!");
    return true;

  } catch (error) {
    console.error("MongoDB unavailable:", error.message);
    console.log("Starting SUPPLYOS without database connection.");
    return false;
  }
};

export default connectDB;