const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
  user:   { type: mongoose.Schema.Types.ObjectId, ref: 'User',  required: true },
  movie:  { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
  status: { type: String, enum: ['watched', 'watchlist', 'dropped'], required: true },
  rating: { type: Number, min: 1, max: 5, default: null },
  review: { type: String, default: '' },
}, { timestamps: true });

// One log entry per user per movie
logSchema.index({ user: 1, movie: 1 }, { unique: true });

module.exports = mongoose.model('Log', logSchema);