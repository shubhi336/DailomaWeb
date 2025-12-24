const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
    bookCaterer, getMyCatererBookings, cancelCatererBooking,
    bookVenue, getMyVenueBookings, cancelVenueBooking,
    bookDecorator, getMyDecoratorBookings, cancelDecoratorBooking,
    bookCar, getMyCarBookings, cancelCarBooking,
} = require('../controllers/bookingsController');

// Caterer bookings
router.post('/caterers', protect, bookCaterer);
router.get('/caterers/my', protect, getMyCatererBookings);
router.delete('/caterers/:id', protect, cancelCatererBooking);

// Venue bookings
router.post('/venues', protect, bookVenue);
router.get('/venues/my', protect, getMyVenueBookings);
router.delete('/venues/:id', protect, cancelVenueBooking);

// Decorator bookings
router.post('/decorators', protect, bookDecorator);
router.get('/decorators/my', protect, getMyDecoratorBookings);
router.delete('/decorators/:id', protect, cancelDecoratorBooking);

// Car bookings
router.post('/cars', protect, bookCar);
router.get('/cars/my', protect, getMyCarBookings);
router.delete('/cars/:id', protect, cancelCarBooking);

module.exports = router;
