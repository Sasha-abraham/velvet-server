const Log = require('../models/Log');

exports.getReviews = async (req, res) => {
  try {
    const reviews = await Log.find({
      tmdbId: req.params.movieId,
      review: { $ne: '' }
    }).populate('user', 'name');

    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};