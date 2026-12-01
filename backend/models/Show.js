const mongoose = require('mongoose');
const showSchema = new mongoose.Schema({
  movie: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
  cinemaName: { type: String, required: true, default: 'CineBook Cinemas' },
  city: { type: String, required: true, default: 'Ludhiana' },
  screen: { type: String, default: 'Screen 1' },
  showTime: { type: Date, required: true },
  ticketPrice: { type: Number, required: true, default: 180, min: 1 },
  totalSeats: { type: Number, default: 80 },
  bookedSeats: [{ type: String }],
  seedKey: { type: String, sparse: true }
}, { timestamps: true });
showSchema.index({ movie: 1, showTime: 1, city: 1 });
module.exports = mongoose.model('Show', showSchema);
