const router  = require('express').Router();
const protect = require('../middleware/auth');
const { chat, getRecommendations } = require('../controllers/aiController');

router.post('/chat',           protect, chat);
router.get('/recommendations', protect, getRecommendations);

module.exports = router;
