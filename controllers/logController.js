const Log    = require('../models/Log');
const Review = require('../models/Review');

// POST /api/logs
exports.saveLog = async (req, res) => {
  try {
    const { tmdbId, title, poster, genre, year, status, rating, review } = req.body;
    const userId = req.user.id;

    console.log('Saving log:', { userId, tmdbId, status }); // debug line

    const log = await Log.findOneAndUpdate(
      { user: userId, tmdbId: String(tmdbId) },
      { status, rating: rating || null, review: review || '', title, poster, genre, year },
      { new: true, upsert: true, runValidators: true }
    );

    if (status === 'watched' && rating) {
      await Review.findOneAndUpdate(
        { user: userId, tmdbId: String(tmdbId) },
        { rating, text: review || '' },
        { upsert: true, new: true }
      );
    }

    res.json(log);
  } catch (err) {
    console.error('Log save error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// GET /api/logs/:userId
exports.getUserLogs = async (req, res) => {
  try {
    const logs = await Log.find({ user: req.params.userId });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.deleteLog = async (req, res) => {
  try {
    const { tmdbId } = req.params;
    const userId = req.user.id;

    await Log.findOneAndDelete({ user: userId, tmdbId });
    await Review.findOneAndDelete({ user: userId, tmdbId });

    res.json({ message: 'Log deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const getMovieReviews = async (req, res) => {
  try {
    const reviews = await Log.find({
      tmdbId: req.params.tmdbId,
      review: { $ne: "" }
    }).populate("user", "name");

    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};