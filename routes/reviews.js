const router = require('express').Router();
const { getReviews } = require('../controllers/reviewController');

router.get('/:movieId', getReviews);

module.exports = router;