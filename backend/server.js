import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import taskRoutes from './routes/taskRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

// Load environment variables
dotenv.config();

// Initialize express app
const app = express();

// Set default PORT
const PORT = process.env.PORT || 5000;

// Enable CORS with support for frontend requests
app.use(cors({
  origin: '*', // Allow all origins for testing/development
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parser middleware
app.use(express.json());

// Main entry check route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the Student Mini Project Management Portal API',
    storageMode: global.isUsingInMemoryFallback ? 'In-Memory Fallback Mode' : 'MongoDB Database Mode',
    isInMemoryFallback: !!global.isUsingInMemoryFallback
  });
});

// Mount Routes
app.use('/api/tasks', taskRoutes);

// Route Not Found fallback middleware
app.use(notFound);

// Centralized error handler middleware
app.use(errorHandler);

// Connect to Database first then start server
const startServer = async () => {
  console.log('Starting Student Project Portal Backend...');
  await connectDB();
  
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Mode: ${global.isUsingInMemoryFallback ? 'IN-MEMORY FALLBACK (Active)' : 'MONGODB DATABASE (Active)'}`);
  });
};

startServer();
