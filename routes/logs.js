const router  = require('express').Router();
const protect = require('../middleware/auth');
const { saveLog, getUserLogs } = require('../controllers/logController');

router.post('/',         protect, saveLog);
router.get('/:userId',   protect, getUserLogs);

module.exports = router;