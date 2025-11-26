const { getAllMovies, getMoviesByDirector, addMovie, getMovieById, getMoviesByYear, deleteMovieById, updateMovieById } = require('../Data/DB_movies');

const featchAllMovies = async (req, res) => {
    try {
        const movies = await getAllMovies();
        res.status(200).json({ success: true, data: movies });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

const featchMoviesById = async (req, res) => {
    try {
        const {id} = req.perams;
        const movie = await getMovieById(id);
        res.status(200).json({ success: true, data: movie });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

const featchMoviesByDirector = async (req, res) => {
    try {
        const {director} = req.perams;
        const movies = await getMoviesByDirector(director);
        res.status(200).json({ success: true, data: movies });
    } catch (error) {
        if (!movies) {
            return res.status(404).json({ success: false, message: 'No movies found for the specified director' });
        }
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

const createMovie = async (req, res) => {
    try {
        const {title, director, year} = req.body;
        const newMovie = await addMovie({title, director, year});
        res.status(201).json({ success: true, data: newMovie });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Faild to add movie' });
    }
};

const modifieMovieById = async (req, res) => {
    try {
        const {id} = req.perams;
        const {title, director, year} = req.body;
        const updatedMovie = await updateMovieById(id, {title, director, year});
        res.status(200).json({ success: true, data: updatedMovie });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

const getMoviesByYear = async (req, res) => {
    try {
        const {year} = req.perams;
        const movies = await getMoviesByYear(year);
        res.status(200).json({ success: true, data: movies });
    } catch (error) {
        res.status(500).json({ success: false, message: 'faild to get movie by year' });
    }
};

const removeMovieById = async (req, res) => {
    try {
        const {id} = req.perams;
        const success = await deleteMovieById(id);
        res.status(200).json({ success: true, message: 'Movie deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

module.exports = {
    featchAllMovies,
    featchMoviesById,
    featchMoviesByDirector,
    createMovie,
    modifieMovieById,
    getMoviesByYear,
    removeMovieById
};