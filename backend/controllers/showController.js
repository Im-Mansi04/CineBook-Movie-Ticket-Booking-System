const Show = require('../models/Show');
exports.listForMovie = async (req, res) => {
  try {
    const start = req.query.date ? new Date(`${req.query.date}T00:00:00`) : new Date();
    const end = new Date(start); end.setDate(end.getDate() + 1);
    const city = req.query.city || 'Ludhiana';
    const shows = await Show.find({ movie: req.params.movieId, city: new RegExp(`^${city}$`, 'i'), showTime: { $gte: start, $lt: end } }).sort({ showTime: 1 });
    res.json(shows.map(s => ({ ...s.toObject(), availableSeats: s.totalSeats - s.bookedSeats.length })));
  } catch (error) { res.status(500).json({ message: 'Unable to load showtimes.' }); }
};
exports.getShow = async (req, res) => {
  try {
    const show = await Show.findById(req.params.id).populate('movie');
    if (!show) return res.status(404).json({ message: 'Showtime not found.' });
    res.json({ ...show.toObject(), availableSeats: show.totalSeats - show.bookedSeats.length });
  } catch (error) { res.status(400).json({ message: 'Invalid showtime ID.' }); }
};
