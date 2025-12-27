const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const helpRoutes = require('./routes/helpRoutes');
const profileRoutes = require('./routes/profileRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

// ── Middleware ─────────────────────────────────────────────────────────────────
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    credentials: true,
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve static files from public folder (for uploaded images)
app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));

// Request logger (development)
if (process.env.NODE_ENV !== 'production') {
    app.use((req, _res, next) => {
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
        next();
    });
}

// ── Routes ─────────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api', serviceRoutes);           // /api/caterers, /api/venues, etc.
app.use('/api/bookings', bookingRoutes);  // /api/bookings/caterers, etc.
app.use('/api/help', helpRoutes);         // /api/help
app.use('/api/profile', profileRoutes);   // /api/profile
app.use('/api/admin', adminRoutes);       // /api/admin/bookings/..., /api/admin/help

// Health check
app.get('/api/health', (_req, res) => {
    res.status(200).json({ success: true, message: 'Dailoma API is running ✅', timestamp: new Date().toISOString() });
});

// 404 handler
app.use((_req, res) => {
    res.status(404).json({ success: false, message: 'Route not found.' });
});

// Global error handler
app.use((err, _req, res, _next) => {
    console.error('Unhandled error:', err.stack);
    res.status(500).json({ success: false, message: 'Internal server error.' });
});

module.exports = app;
