// Handle 404 Errors (Not Found routes)
export const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    error: `Resource not found: ${req.originalUrl}`
  });
};

// Global Error Handler Middleware
export const errorHandler = (err, req, res, next) => {
  console.error('Error stack:', err.stack);
  
  // Default to 500 Server Error
  const statusCode = err.statusCode || res.statusCode === 200 ? 500 : res.statusCode;
  
  res.status(statusCode).json({
    success: false,
    error: err.message || 'An unexpected server error occurred',
    // Hide details in production if needed, but since it's a student project let's output details
    details: process.env.NODE_ENV === 'production' ? null : err.stack
  });
};
