/**
 * Main Server Entry Point
 * INSY7314 - Information Systems 3D
 * ICE Task 2: Structured Backend API Development with Express
 */

// Import required modules
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Import routes
const movieRoutes = require('./src/routes/movie.routes');

// Import middleware
const errorHandler = require('./src/middleware/errorHandler.middleware');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 4000;

/**
 * Controlled CORS Configuration
 * Allows specific origins to access the API
 */
const corsOptions = {
    origin: ['http://localhost:3000', 'http://localhost:4000', 'http://127.0.0.1:4000'],
    optionsSuccessStatus: 200,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
};

// Middleware
app.use(cors(corsOptions)); // Controlled CORS
app.use(express.json()); // Parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

/**
 * Root Route - Welcome message
 * GET http://localhost:4000
 */
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome to the Structured Backend API',
        version: '1.0.0',
        endpoints: {
            health: '/health',
            movies: '/api/movies'
        }
    });
});

/**
 * Health Check Route - Server health monitoring
 * GET http://localhost:4000/health
 */
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        status: 'Server is running',
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

/**
 * Movie Routes
 * All routes will be prefixed with /api/movies
 */
app.use('/api/movies', movieRoutes);

/**
 * 404 Route Handler - Catch all unmatched routes
 */
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
        requestedUrl: req.originalUrl
    });
});

/**
 * Central Error Handler Middleware
 * Must be placed after all routes and before server.listen()
 */
app.use(errorHandler);

/**
 * Start the server
 */
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`📖 Health check: http://localhost:${PORT}/health`);
    console.log(`🎬 Movies API: http://localhost:${PORT}/api/movies`);
});