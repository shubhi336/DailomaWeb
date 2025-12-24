const { pool } = require('../config/db');

// ── CATERER BOOKINGS ───────────────────────────────────────────────────────────
const bookCaterer = async (req, res) => {
    try {
        const { caterer_id, caterer_name, caterer_specialty, caterer_price, caterer_image, plates, booking_date } = req.body;
        if (!caterer_id || !plates || !booking_date) {
            return res.status(400).json({ success: false, message: 'caterer_id, plates, and booking_date are required.' });
        }
        const result = await pool.query(
            `INSERT INTO bookings_caterers (user_id, caterer_id, caterer_name, caterer_specialty, caterer_price, caterer_image, plates, booking_date)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
            [req.user.id, caterer_id, caterer_name, caterer_specialty, caterer_price, caterer_image, plates, booking_date]
        );
        return res.status(201).json({ success: true, message: 'Caterer booked successfully!', data: result.rows[0] });
    } catch (err) {
        console.error('bookCaterer error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to book caterer.' });
    }
};

const getMyCatererBookings = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT bc.*, u.username FROM bookings_caterers bc
       JOIN users u ON bc.user_id = u.id
       WHERE bc.user_id = $1 AND bc.status = 'active'
       ORDER BY bc.created_at DESC`,
            [req.user.id]
        );
        return res.status(200).json({ success: true, data: result.rows });
    } catch (err) {
        console.error('getMyCatererBookings error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch caterer bookings.' });
    }
};

const cancelCatererBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            `UPDATE bookings_caterers SET status='cancelled'
       WHERE id=$1 AND (user_id=$2 OR $3='admin') RETURNING *`,
            [id, req.user.id, req.user.role]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Booking not found or not authorized.' });
        }
        return res.status(200).json({ success: true, message: 'Caterer booking cancelled.' });
    } catch (err) {
        console.error('cancelCatererBooking error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to cancel booking.' });
    }
};

const getAllCatererBookings = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT bc.*, u.username, u.email FROM bookings_caterers bc
       JOIN users u ON bc.user_id = u.id
       WHERE bc.status = 'active'
       ORDER BY bc.created_at DESC`
        );
        return res.status(200).json({ success: true, data: result.rows });
    } catch (err) {
        console.error('getAllCatererBookings error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch all caterer bookings.' });
    }
};

// ── VENUE BOOKINGS ─────────────────────────────────────────────────────────────
const bookVenue = async (req, res) => {
    try {
        const { venue_id, venue_name, venue_type, venue_price, venue_image, booking_date } = req.body;
        if (!venue_id || !booking_date) {
            return res.status(400).json({ success: false, message: 'venue_id and booking_date are required.' });
        }
        const result = await pool.query(
            `INSERT INTO bookings_venues (user_id, venue_id, venue_name, venue_type, venue_price, venue_image, booking_date)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
            [req.user.id, venue_id, venue_name, venue_type, venue_price, venue_image, booking_date]
        );
        return res.status(201).json({ success: true, message: 'Venue booked successfully!', data: result.rows[0] });
    } catch (err) {
        console.error('bookVenue error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to book venue.' });
    }
};

const getMyVenueBookings = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT bv.*, u.username FROM bookings_venues bv
       JOIN users u ON bv.user_id = u.id
       WHERE bv.user_id = $1 AND bv.status = 'active'
       ORDER BY bv.created_at DESC`,
            [req.user.id]
        );
        return res.status(200).json({ success: true, data: result.rows });
    } catch (err) {
        console.error('getMyVenueBookings error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch venue bookings.' });
    }
};

const cancelVenueBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            `UPDATE bookings_venues SET status='cancelled'
       WHERE id=$1 AND (user_id=$2 OR $3='admin') RETURNING *`,
            [id, req.user.id, req.user.role]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Booking not found or not authorized.' });
        }
        return res.status(200).json({ success: true, message: 'Venue booking cancelled.' });
    } catch (err) {
        console.error('cancelVenueBooking error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to cancel booking.' });
    }
};

const getAllVenueBookings = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT bv.*, u.username, u.email FROM bookings_venues bv
       JOIN users u ON bv.user_id = u.id
       WHERE bv.status = 'active'
       ORDER BY bv.created_at DESC`
        );
        return res.status(200).json({ success: true, data: result.rows });
    } catch (err) {
        console.error('getAllVenueBookings error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch all venue bookings.' });
    }
};

// ── DECORATOR BOOKINGS ─────────────────────────────────────────────────────────
const bookDecorator = async (req, res) => {
    try {
        const { decorator_id, decorator_name, decorator_style, decorator_price, decorator_image, booking_date } = req.body;
        if (!decorator_id || !booking_date) {
            return res.status(400).json({ success: false, message: 'decorator_id and booking_date are required.' });
        }
        const result = await pool.query(
            `INSERT INTO bookings_decorators (user_id, decorator_id, decorator_name, decorator_style, decorator_price, decorator_image, booking_date)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
            [req.user.id, decorator_id, decorator_name, decorator_style, decorator_price, decorator_image, booking_date]
        );
        return res.status(201).json({ success: true, message: 'Decorator booked successfully!', data: result.rows[0] });
    } catch (err) {
        console.error('bookDecorator error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to book decorator.' });
    }
};

const getMyDecoratorBookings = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT bd.*, u.username FROM bookings_decorators bd
       JOIN users u ON bd.user_id = u.id
       WHERE bd.user_id = $1 AND bd.status = 'active'
       ORDER BY bd.created_at DESC`,
            [req.user.id]
        );
        return res.status(200).json({ success: true, data: result.rows });
    } catch (err) {
        console.error('getMyDecoratorBookings error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch decorator bookings.' });
    }
};

const cancelDecoratorBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            `UPDATE bookings_decorators SET status='cancelled'
       WHERE id=$1 AND (user_id=$2 OR $3='admin') RETURNING *`,
            [id, req.user.id, req.user.role]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Booking not found or not authorized.' });
        }
        return res.status(200).json({ success: true, message: 'Decorator booking cancelled.' });
    } catch (err) {
        console.error('cancelDecoratorBooking error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to cancel booking.' });
    }
};

const getAllDecoratorBookings = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT bd.*, u.username, u.email FROM bookings_decorators bd
       JOIN users u ON bd.user_id = u.id
       WHERE bd.status = 'active'
       ORDER BY bd.created_at DESC`
        );
        return res.status(200).json({ success: true, data: result.rows });
    } catch (err) {
        console.error('getAllDecoratorBookings error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch all decorator bookings.' });
    }
};

// ── CAR BOOKINGS ───────────────────────────────────────────────────────────────
const bookCar = async (req, res) => {
    try {
        const { car_id, car_name, car_type, car_price, car_image, booking_date, booking_time } = req.body;
        if (!car_id || !booking_date) {
            return res.status(400).json({ success: false, message: 'car_id and booking_date are required.' });
        }
        const result = await pool.query(
            `INSERT INTO bookings_cars (user_id, car_id, car_name, car_type, car_price, car_image, booking_date, booking_time)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
            [req.user.id, car_id, car_name, car_type, car_price, car_image, booking_date, booking_time || null]
        );
        return res.status(201).json({ success: true, message: 'Car booked successfully!', data: result.rows[0] });
    } catch (err) {
        console.error('bookCar error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to book car.' });
    }
};

const getMyCarBookings = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT bc.*, u.username FROM bookings_cars bc
       JOIN users u ON bc.user_id = u.id
       WHERE bc.user_id = $1 AND bc.status = 'active'
       ORDER BY bc.created_at DESC`,
            [req.user.id]
        );
        return res.status(200).json({ success: true, data: result.rows });
    } catch (err) {
        console.error('getMyCarBookings error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch car bookings.' });
    }
};

const cancelCarBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            `UPDATE bookings_cars SET status='cancelled'
       WHERE id=$1 AND (user_id=$2 OR $3='admin') RETURNING *`,
            [id, req.user.id, req.user.role]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Booking not found or not authorized.' });
        }
        return res.status(200).json({ success: true, message: 'Car booking cancelled.' });
    } catch (err) {
        console.error('cancelCarBooking error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to cancel booking.' });
    }
};

const getAllCarBookings = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT bc.*, u.username, u.email FROM bookings_cars bc
       JOIN users u ON bc.user_id = u.id
       WHERE bc.status = 'active'
       ORDER BY bc.created_at DESC`
        );
        return res.status(200).json({ success: true, data: result.rows });
    } catch (err) {
        console.error('getAllCarBookings error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch all car bookings.' });
    }
};

module.exports = {
    bookCaterer, getMyCatererBookings, cancelCatererBooking, getAllCatererBookings,
    bookVenue, getMyVenueBookings, cancelVenueBooking, getAllVenueBookings,
    bookDecorator, getMyDecoratorBookings, cancelDecoratorBooking, getAllDecoratorBookings,
    bookCar, getMyCarBookings, cancelCarBooking, getAllCarBookings,
};
