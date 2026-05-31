import mongoose from 'mongoose';

/**
 * Cache the connection across invocations. In a serverless environment the
 * module can be reused between requests, so we reuse an existing connection
 * instead of opening a new one every time (which would exhaust the pool).
 */
let cached = globalThis._mongoose;
if (!cached) {
  cached = globalThis._mongoose = { conn: null, promise: null };
}

const connectDB = async () => {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      throw new Error('MONGO_URI is not defined. Did you create a .env file?');
    }
    cached.promise = mongoose
      .connect(uri, { serverSelectionTimeoutMS: 8000 })
      .then((m) => {
        console.log(`MongoDB connected: ${m.connection.host}`);
        return m;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    // Don't cache a failed attempt, otherwise every later request reuses the
    // rejected promise and never retries.
    cached.promise = null;
    throw err;
  }
  return cached.conn;
};

export default connectDB;
