import {
  saveLog,
  getUserLogs,
  deleteLog,
  getMovieReviews
} from "../controllers/logController.js";

const router  = require('express').Router();
const protect = require('../middleware/auth');
const { saveLog, getUserLogs, deleteLog } = require('../controllers/logController');

router.post('/',             protect, saveLog);
router.get('/:userId',       protect, getUserLogs);
router.delete('/:tmdbId',    protect, deleteLog);
router.get("/movie/:tmdbId", getMovieReviews);

module.exports = router;