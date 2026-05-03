const Log    = require('../models/Log');
const Review = require('../models/Review');
const Movie  = require('../models/Movie');

exports.saveLog = async (req, res) => {
  try {
    const { movieId, status, rating, review } = req.body;
    const userId = req.user.id;

    const log = await Log.findOneAndUpdate(
      { user: userId, movie: movieId },
      { status, rating: rating || null, review: review || '' },
      { new: true, upsert: true, runValidators: true }
    );

    // If watched and rated, save review and recalculate avg
    if (status === 'watched' && rating) {
      await Review.findOneAndUpdate(
        { user: userId, movie: movieId },
        { rating, text: review || '' },
        { upsert: true, new: true }
      );

      const allReviews = await Review.find({ movie: movieId });
      const avg = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
      await Movie.findByIdAndUpdate(movieId, { rating: Math.round(avg * 10) / 10 });
    }

    res.json(log);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getUserLogs = async (req, res) => {
  try {
    const logs = await Log.find({ user: req.params.userId })
      .populate('movie');
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};