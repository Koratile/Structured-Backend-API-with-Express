/**
 * Movie Routes
 * Defines all API endpoints for movie operations
 * INSY7314 - ICE Task 2
 */

const express = require('express');
const router = express.Router();

// Import controller
const movieController = require('../controllers/movie.controller');

// Import validation middleware
const {
    validateMovie,
    validateMovieUpdate,
    validateMovieId,
    checkValidation
} = require('../middleware/validation.middleware');

/**
 * Routes for movie operations
 */

// GET all movies
// GET /api/movies
router.get('/', movieController.getAllMovies);

// GET a single movie by ID
// GET /api/movies/:id (e.g., /api/movies/m1)
router.get('/:id', validateMovieId, checkValidation, movieController.getMovieById);

// POST add a new movie
// POST /api/movies
router.post('/', validateMovie, checkValidation, movieController.addMovie);

// PUT update a movie
// PUT /api/movies/:id
router.put('/:id', validateMovieUpdate, checkValidation, movieController.updateMovie);

// DELETE a movie
// DELETE /api/movies/:id
router.delete('/:id', validateMovieId, checkValidation, movieController.deleteMovie);

module.exports = router;