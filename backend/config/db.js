import mongoose from 'mongoose';

// Define the global fallback flag
global.isUsingInMemoryFallback = false;

export const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/student_projects';
  
  if (!process.env.MONGO_URI) {
    console.warn('MONGO_URI is not defined in the environment. Attempting to use default local URI: ' + mongoUri);
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 3000, // 3 seconds timeout
    });
    console.log('MongoDB connected successfully.');
    global.isUsingInMemoryFallback = false;
  } catch (error) {
    console.error('MongoDB connection failed. Switching to in-memory fallback storage.');
    console.error('Reason:', error.message);
    global.isUsingInMemoryFallback = true;
  }

  // Setup event listeners to handle dynamic connection drops/reconnects
  mongoose.connection.on('error', (err) => {
    console.error('MongoDB runtime connection error:', err.message);
    global.isUsingInMemoryFallback = true;
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('MongoDB disconnected. Fallback to in-memory database triggered.');
    global.isUsingInMemoryFallback = true;
  });

  mongoose.connection.on('reconnected', () => {
    console.log('MongoDB reconnected. Restoring standard database operations.');
    global.isUsingInMemoryFallback = false;
  });
};
export default connectDB;
