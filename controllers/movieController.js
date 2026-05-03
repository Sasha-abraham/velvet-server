const Movie  = require('../models/Movie');
const Review = require('../models/Review');

exports.getMovies = async (req, res) => {
  try {
    const { q, genre } = req.query;
    let filter = {};

    if (q)                    filter.title = { $regex: q, $options: 'i' };
    if (genre && genre !== 'All') filter.genre = genre;

    const movies = await Movie.find(filter);
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });

    const reviews = await Review.find({ movie: req.params.id })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.json({ ...movie.toObject(), reviews });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};