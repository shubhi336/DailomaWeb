const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const {
    getAllCatererBookings, cancelCatererBooking,
    getAllVenueBookings, cancelVenueBooking,
    getAllDecoratorBookings, cancelDecoratorBooking,
    getAllCarBookings, cancelCarBooking,
} = require('../controllers/bookingsController');
const { getAllHelpRequests, respondToHelpRequest, closeHelpRequest } = require('../controllers/helpController');

// All admin routes require auth + admin role
router.use(protect, adminOnly);

// Admin booking views + cancels
router.get('/bookings/caterers', getAllCatererBookings);
router.delete('/bookings/caterers/:id', cancelCatererBooking);

router.get('/bookings/venues', getAllVenueBookings);
router.delete('/bookings/venues/:id', cancelVenueBooking);

router.get('/bookings/decorators', getAllDecoratorBookings);
router.delete('/bookings/decorators/:id', cancelDecoratorBooking);

router.get('/bookings/cars', getAllCarBookings);
router.delete('/bookings/cars/:id', cancelCarBooking);

// Admin help requests
router.get('/help', getAllHelpRequests);
router.patch('/help/:id/respond', respondToHelpRequest);
router.delete('/help/:id', closeHelpRequest);

module.exports = router;
