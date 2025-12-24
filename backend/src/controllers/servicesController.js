const { pool } = require('../config/db');

// GET /api/caterers
const getCaterers = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM caterers ORDER BY id');
        return res.status(200).json({ success: true, data: result.rows });
    } catch (err) {
        console.error('getCaterers error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch caterers.' });
    }
};

// GET /api/venues
const getVenues = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM venues ORDER BY id');
        return res.status(200).json({ success: true, data: result.rows });
    } catch (err) {
        console.error('getVenues error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch venues.' });
    }
};

// GET /api/decorators
const getDecorators = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM decorators ORDER BY id');
        return res.status(200).json({ success: true, data: result.rows });
    } catch (err) {
        console.error('getDecorators error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch decorators.' });
    }
};

// GET /api/cars
const getCars = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM cars ORDER BY id');
        return res.status(200).json({ success: true, data: result.rows });
    } catch (err) {
        console.error('getCars error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch cars.' });
    }
};

module.exports = { getCaterers, getVenues, getDecorators, getCars };
