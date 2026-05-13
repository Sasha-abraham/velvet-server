const router  = require('express').Router();
const protect = require('../middleware/auth');
const { saveLog, getUserLogs, deleteLog } = require('../controllers/logController');

router.post('/',             protect, saveLog);
router.get('/:userId',       protect, getUserLogs);
router.delete('/:tmdbId',    protect, deleteLog);

module.exports = router;