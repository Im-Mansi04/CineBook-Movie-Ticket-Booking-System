const router = require('express').Router();
const { listForMovie, getShow } = require('../controllers/showController');
router.get('/movie/:movieId', listForMovie);
router.get('/:id', getShow);
module.exports = router;
