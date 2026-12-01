const crypto = require('crypto');
const Show = require('../models/Show');
const Booking = require('../models/Booking');

exports.createBooking = async (req, res) => {
  const { showId, seats } = req.body;
  if (!showId || !Array.isArray(seats) || seats.length === 0) return res.status(400).json({ message: 'Choose at least one seat.' });
  const cleanSeats = [...new Set(seats.map(s => String(s).toUpperCase()))];
  if (cleanSeats.length !== seats.length || cleanSeats.some(s => !/^[A-H](10|[1-9])$/.test(s))) return res.status(400).json({ message: 'One or more selected seats are invalid.' });
  try {
    const show = await Show.findOneAndUpdate(
      { _id: showId, showTime: { $gt: new Date() }, bookedSeats: { $nin: cleanSeats } },
      { $addToSet: { bookedSeats: { $each: cleanSeats } } },
      { new: true }
    ).populate('movie');
    if (!show) return res.status(409).json({ message: 'One or more seats were just booked, or this show has passed. Please choose again.' });
    try {
      const booking = await Booking.create({
        bookingCode: `CB${Date.now().toString(36).toUpperCase()}${crypto.randomBytes(2).toString('hex').toUpperCase()}`,
        user: req.user._id, movie: show.movie._id, show: show._id, seats: cleanSeats,
        totalAmount: cleanSeats.length * show.ticketPrice, paymentMethod: 'Pay at cinema'
      });
      const result = await Booking.findById(booking._id).populate('movie').populate('show').lean();
      res.status(201).json(result);
    } catch (error) {
      await Show.updateOne({ _id: showId }, { $pull: { bookedSeats: { $in: cleanSeats } } });
      throw error;
    }
  } catch (error) { res.status(500).json({ message: error.message || 'Booking could not be completed.' }); }
};
exports.myBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('movie').populate('show').sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) { res.status(500).json({ message: 'Unable to load your bookings.' }); }
};
