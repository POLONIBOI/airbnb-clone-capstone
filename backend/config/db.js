import mongoose from 'mongoose';

/**
 * Open a connection to MongoDB using Mongoose.
 * The connection string is read from the MONGO_URI environment variable.
 * The process exits if the database cannot be reached, because the API
 * is useless without it.
 */
const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      throw new Error('MONGO_URI is not defined. Did you create a .env file?');
    }

    const conn = await mongoose.connect(uri);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
