/**
 * Movie Controller
 * Handles all business logic for movie operations
 * INSY7314 - ICE Task 2
 */

const { movies, generateNewId } = require('../data/movies.data');

/**
 * Movie Controller Object
 * Contains all CRUD operation handlers
 */
const movieController = {
    /**
     * Get all movies
     * GET /api/movies
     * @param {Object} req - Express request object
     * @param {Object} res - Express response object
     */
    getAllMovies: (req, res) => {
        try {
            res.status(200).json({
                success: true,
                count: movies.length,
                data: movies
            });
        } catch (error) {
            // Error will be caught by central error handler
            throw error;
        }
    },

    /**
     * Get a single movie by ID
     * GET /api/movies/:id
     * @param {Object} req - Express request object
     * @param {Object} res - Express response object
     */
    getMovieById: (req, res) => {
        try {
            const { id } = req.params;
            
            // Find movie by ID
            const movie = movies.find(m => m.id === id);
            
            if (!movie) {
                return res.status(404).json({
                    success: false,
                    message: `Movie with ID ${id} not found`
                });
            }

            res.status(200).json({
                success: true,
                data: movie
            });
        } catch (error) {
            throw error;
        }
    },

    /**
     * Add a new movie
     * POST /api/movies
     * @param {Object} req - Express request object
     * @param {Object} res - Express response object
     */
    addMovie: (req, res) => {
        try {
            const { title, director, year, genre, rating, description } = req.body;

            // Create new movie object
            const newMovie = {
                id: generateNewId(),
                title: title.trim(),
                director: director.trim(),
                year: parseInt(year),
                genre: genre.trim(),
                rating: parseFloat(rating),
                description: description ? description.trim() : ''
            };

            // Add to in-memory array
            movies.push(newMovie);

            res.status(201).json({
                success: true,
                message: 'Movie added successfully',
                data: newMovie
            });
        } catch (error) {
            throw error;
        }
    },

    /**
     * Update an existing movie
     * PUT /api/movies/:id
     * @param {Object} req - Express request object
     * @param {Object} res - Express response object
     */
    updateMovie: (req, res) => {
        try {
            const { id } = req.params;
            const { title, director, year, genre, rating, description } = req.body;

            // Find movie index
            const movieIndex = movies.findIndex(m => m.id === id);
            
            if (movieIndex === -1) {
                return res.status(404).json({
                    success: false,
                    message: `Movie with ID ${id} not found`
                });
            }

            // Update movie (only fields provided in request)
            movies[movieIndex] = {
                ...movies[movieIndex],
                title: title || movies[movieIndex].title,
                director: director || movies[movieIndex].director,
                year: year || movies[movieIndex].year,
                genre: genre || movies[movieIndex].genre,
                rating: rating || movies[movieIndex].rating,
                description: description || movies[movieIndex].description
            };

            res.status(200).json({
                success: true,
                message: 'Movie updated successfully',
                data: movies[movieIndex]
            });
        } catch (error) {
            throw error;
        }
    },

    /**
     * Delete a movie by ID
     * DELETE /api/movies/:id
     * @param {Object} req - Express request object
     * @param {Object} res - Express response object
     */
    deleteMovie: (req, res) => {
        try {
            const { id } = req.params;

            // Find movie index
            const movieIndex = movies.findIndex(m => m.id === id);
            
            if (movieIndex === -1) {
                return res.status(404).json({
                    success: false,
                    message: `Movie with ID ${id} not found`
                });
            }

            // Remove movie from array
            const deletedMovie = movies.splice(movieIndex, 1)[0];

            res.status(200).json({
                success: true,
                message: 'Movie deleted successfully',
                data: deletedMovie
            });
        } catch (error) {
            throw error;
        }
    }
};

module.exports = movieController;