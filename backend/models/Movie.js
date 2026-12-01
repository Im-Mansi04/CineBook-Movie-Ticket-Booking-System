const mongoose = require('mongoose');
const movieSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, unique: true, sparse: true },
  synopsis: { type: String, default: '' },
  genre: { type: String, required: true },
  language: { type: String, default: 'English' },
  durationMins: { type: Number, default: 120 },
  certification: { type: String, default: 'UA 13+' },
  rating: { type: Number, default: 8.0, min: 0, max: 10 },
  releaseDate: { type: Date },
  posterUrl: { type: String, required: true },
  backdropUrl: { type: String, default: '' },
  director: { type: String, default: '' },
  cast: [{ type: String }],
  featured: { type: Boolean, default: false },
  active: { type: Boolean, default: true },
  isSeeded: { type: Boolean, default: false }
}, { timestamps: true });
movieSchema.index({ title: 'text', synopsis: 'text', genre: 'text' });
module.exports = mongoose.model('Movie', movieSchema);
