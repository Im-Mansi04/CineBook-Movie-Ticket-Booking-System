const router = require('express').Router();
const protect = require('../middleware/authMiddleware');
const { createBooking, myBookings } = require('../controllers/bookingController');
router.use(protect);
router.post('/', createBooking);
router.get('/mine', myBookings);
module.exports = router;
