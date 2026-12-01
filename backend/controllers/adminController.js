const Movie = require('../models/Movie');
const Show = require('../models/Show');
const Booking = require('../models/Booking');

exports.listAllMovies = async (req, res) => res.json(await Movie.find().sort({ createdAt: -1 }));
exports.createMovie = async (req, res) => {
  try {
    const payload = { ...req.body, slug: `${String(req.body.title || 'movie').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}` };
    const movie = await Movie.create(payload); res.status(201).json(movie);
  } catch (error) { res.status(400).json({ message: error.message || 'Could not create movie.' }); }
};
exports.updateMovie = async (req, res) => {
  try { const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }); if (!movie) return res.status(404).json({ message: 'Movie not found.' }); res.json(movie); }
  catch (error) { res.status(400).json({ message: error.message || 'Could not update movie.' }); }
};
exports.deleteMovie = async (req, res) => {
  try { const movie = await Movie.findByIdAndUpdate(req.params.id, { active: false }, { new: true }); if (!movie) return res.status(404).json({ message: 'Movie not found.' }); res.json({ message: 'Movie hidden from the public catalogue.' }); }
  catch (error) { res.status(400).json({ message: 'Could not remove movie.' }); }
};
exports.createShow = async (req, res) => {
  try {
    const { movie, showTime, cinemaName, city, screen, ticketPrice } = req.body;
    if (!movie || !showTime || !new Date(showTime).getTime()) return res.status(400).json({ message: 'Movie and valid showtime are required.' });
    if (new Date(showTime) <= new Date()) return res.status(400).json({ message: 'Showtime must be in the future.' });
    const show = await Show.create({ movie, showTime, cinemaName: cinemaName || 'CineBook Cinemas', city: city || 'Ludhiana', screen: screen || 'Screen 1', ticketPrice: Number(ticketPrice) || 180 });
    res.status(201).json(await show.populate('movie'));
  } catch (error) { res.status(400).json({ message: error.message || 'Could not create showtime.' }); }
};
exports.listBookings = async (req, res) => {
  const bookings = await Booking.find().populate('movie').populate('show').populate('user', 'name email').sort({ createdAt: -1 }).limit(200);
  res.json(bookings);
};
