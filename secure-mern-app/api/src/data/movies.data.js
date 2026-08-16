/**
 * In-Memory Data Store for Movies
 * Temporary storage - resets when server restarts
 */

// Initial movie data with at least 5 attributes
const movies = [
    {
        id: 'm1',
        title: 'Inception',
        director: 'Christopher Nolan',
        year: 2010,
        genre: 'Sci-Fi',
        rating: 8.8,
        description: 'A thief who steals corporate secrets through dream-sharing technology.'
    },
    {
        id: 'm2',
        title: 'The Dark Knight',
        director: 'Christopher Nolan',
        year: 2008,
        genre: 'Action',
        rating: 9.0,
        description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham.'
    },
    {
        id: 'm3',
        title: 'Interstellar',
        director: 'Christopher Nolan',
        year: 2014,
        genre: 'Sci-Fi',
        rating: 8.6,
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival."
    },
    {
        id: 'm4',
        title: 'The Matrix',
        director: 'Lana Wachowski, Lilly Wachowski',
        year: 1999,
        genre: 'Action',
        rating: 8.7,
        description: 'A computer hacker learns about the true nature of his reality and his role in the war against its controllers.'
    },
    {
        id: 'm5',
        title: 'Gladiator',
        director: 'Ridley Scott',
        year: 2000,
        genre: 'Action',
        rating: 8.5,
        description: 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family.'
    }
];

/**
 * Helper function to generate new ID
 * @returns {string} New movie ID
 */
const generateNewId = () => {
    const lastId = movies.length > 0 
        ? parseInt(movies[movies.length - 1].id.substring(1)) 
        : 0;
    return `m${lastId + 1}`;
};

module.exports = {
    movies,
    generateNewId
};