const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
  user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tmdbId:  { type: String, required: true },
  title:   { type: String, required: true },
  poster:  { type: String, default: '' },
  genre:   { type: String, default: '' },
  year:    { type: Number },
  status:  { type: String, enum: ['watched', 'watchlist', 'dropped'], required: true },
  rating:  { type: Number, min: 1, max: 5, default: null },
  review:  { type: String, default: '' },
}, { timestamps: true, strict: true });

logSchema.index({ user: 1, tmdbId: 1 }, { unique: true });

module.exports = mongoose.model('Log', logSchema);