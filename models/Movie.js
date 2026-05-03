const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title:    { type: String, required: true },
  year:     { type: Number, required: true },
  genre:    { type: String, required: true },
  runtime:  { type: String },
  director: { type: String },
  synopsis: { type: String },
  tagline:  { type: String },
  cast:     [{ type: String }],
  emoji:    { type: String },
  rating:   { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Movie', movieSchema);