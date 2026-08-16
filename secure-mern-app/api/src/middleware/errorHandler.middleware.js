/**
 * Central Error Handler Middleware
 * Catches all errors thrown in the application
 * INSY7314 - ICE Task 2
 */

/**
 * Global error handler middleware
 * @param {Error} err - Error object
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const errorHandler = (err, req, res, next) => {
    // Log error for debugging
    console.error('Error occurred:', {
        message: err.message,
        stack: err.stack,
        timestamp: new Date().toISOString(),
        url: req.url,
        method: req.method
    });

    // Determine status code
    const statusCode = err.status || err.statusCode || 500;

    // Prepare error response
    const errorResponse = {
        success: false,
        message: err.message || 'Internal Server Error',
        timestamp: new Date().toISOString()
    };

    // Include stack trace only in development environment
    if (process.env.NODE_ENV === 'development') {
        errorResponse.stack = err.stack;
        errorResponse.path = req.path;
        errorResponse.method = req.method;
    }

    // Send error response
    res.status(statusCode).json(errorResponse);
};

/**
 * Custom error class for API errors
 * Can be used to throw specific errors with status codes
 */
class ApiError extends Error {
    constructor(message, statusCode = 500) {
        super(message);
        this.statusCode = statusCode;
        this.status = statusCode >= 400 && statusCode < 500 ? 'fail' : 'error';
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = errorHandler;
module.exports.ApiError = ApiError;