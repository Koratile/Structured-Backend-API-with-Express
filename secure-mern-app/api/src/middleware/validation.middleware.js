/**
 * Input Validation Middleware
 * Uses express-validator for request validation
 * INSY7314 - ICE Task 2
 */

const { body, param, validationResult } = require('express-validator');

/**
 * Validation rules for adding a new movie
 */
const validateMovie = [
    // Title validation
    body('title')
        .notEmpty()
        .withMessage('Title is required')
        .isString()
        .withMessage('Title must be a string')
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Title must be between 2 and 100 characters'),

    // Director validation
    body('director')
        .notEmpty()
        .withMessage('Director is required')
        .isString()
        .withMessage('Director must be a string')
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('Director must be between 2 and 50 characters'),

    // Year validation
    body('year')
        .notEmpty()
        .withMessage('Year is required')
        .isInt({ min: 1888, max: new Date().getFullYear() + 1 })
        .withMessage(`Year must be a valid year between 1888 and ${new Date().getFullYear() + 1}`),

    // Genre validation
    body('genre')
        .notEmpty()
        .withMessage('Genre is required')
        .isString()
        .withMessage('Genre must be a string')
        .trim()
        .isLength({ min: 2, max: 30 })
        .withMessage('Genre must be between 2 and 30 characters'),

    // Rating validation
    body('rating')
        .notEmpty()
        .withMessage('Rating is required')
        .isFloat({ min: 0, max: 10 })
        .withMessage('Rating must be a number between 0 and 10'),

    // Description validation (optional)
    body('description')
        .optional()
        .isString()
        .withMessage('Description must be a string')
        .trim()
        .isLength({ max: 500 })
        .withMessage('Description cannot exceed 500 characters')
];

/**
 * Validation rules for updating a movie
 * All fields are optional but must meet validation criteria if provided
 */
const validateMovieUpdate = [
    // ID validation
    param('id')
        .notEmpty()
        .withMessage('Movie ID is required')
        .matches(/^m[0-9]+$/)
        .withMessage('Movie ID must be in format m1, m2, etc.'),

    // Optional fields validation
    body('title')
        .optional()
        .isString()
        .withMessage('Title must be a string')
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Title must be between 2 and 100 characters'),

    body('director')
        .optional()
        .isString()
        .withMessage('Director must be a string')
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('Director must be between 2 and 50 characters'),

    body('year')
        .optional()
        .isInt({ min: 1888, max: new Date().getFullYear() + 1 })
        .withMessage(`Year must be a valid year between 1888 and ${new Date().getFullYear() + 1}`),

    body('genre')
        .optional()
        .isString()
        .withMessage('Genre must be a string')
        .trim()
        .isLength({ min: 2, max: 30 })
        .withMessage('Genre must be between 2 and 30 characters'),

    body('rating')
        .optional()
        .isFloat({ min: 0, max: 10 })
        .withMessage('Rating must be a number between 0 and 10'),

    body('description')
        .optional()
        .isString()
        .withMessage('Description must be a string')
        .trim()
        .isLength({ max: 500 })
        .withMessage('Description cannot exceed 500 characters')
];

/**
 * Validation rules for movie ID parameter
 */
const validateMovieId = [
    param('id')
        .notEmpty()
        .withMessage('Movie ID is required')
        .matches(/^m[0-9]+$/)
        .withMessage('Movie ID must be in format m1, m2, etc.')
];

/**
 * Middleware to check validation results
 * If validation fails, returns 400 with error details
 */
const checkValidation = (req, res, next) => {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array().map(err => ({
                field: err.path,
                message: err.msg
            }))
        });
    }
    
    next();
};

module.exports = {
    validateMovie,
    validateMovieUpdate,
    validateMovieId,
    checkValidation
};