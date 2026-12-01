const router = require('express').Router();
const { listMovies, getMovie } = require('../controllers/movieController');
router.get('/', listMovies);
router.get('/:id', getMovie);
module.exports = router;
