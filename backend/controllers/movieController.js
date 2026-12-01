const Movie = require('../models/Movie');
exports.listMovies = async (req, res) => {
  try {
    const filter = { active: true };
    if (req.query.genre && req.query.genre !== 'All') filter.genre = req.query.genre;
    if (req.query.q) filter.$text = { $search: req.query.q };
    const movies = await Movie.find(filter).sort({ featured: -1, createdAt: -1 });
    res.json(movies);
  } catch (error) { res.status(500).json({ message: 'Unable to load movies.' }); }
};
exports.getMovie = async (req, res) => {
  try {
    const movie = await Movie.findOne({ _id: req.params.id, active: true });
    if (!movie) return res.status(404).json({ message: 'Movie not found.' });
    res.json(movie);
  } catch (error) { res.status(400).json({ message: 'Invalid movie ID.' }); }
};
