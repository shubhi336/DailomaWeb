const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');

const generateToken = (payload) =>
    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

// POST /api/auth/register
const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ success: false, message: 'Username, email, and password are required.' });
        }
        if (password.length < 6) {
            return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });
        }

        // Check for existing user
        const existing = await pool.query(
            'SELECT id FROM users WHERE email = $1 OR username = $2',
            [email, username]
        );
        if (existing.rows.length > 0) {
            return res.status(409).json({ success: false, message: 'Email or username already in use.' });
        }

        const password_hash = await bcrypt.hash(password, 12);
        const result = await pool.query(
            `INSERT INTO users (username, email, password_hash, role)
       VALUES ($1, $2, $3, 'user')
       RETURNING id, username, email, role, created_at`,
            [username, email, password_hash]
        );

        const user = result.rows[0];
        const token = generateToken({ id: user.id, role: user.role });

        console.log(`✅ New user registered: ${user.username} (${user.email})`);
        return res.status(201).json({ success: true, token, user });
    } catch (err) {
        console.error('Register error:', err.message);
        return res.status(500).json({ success: false, message: 'Server error during registration.' });
    }
};

// POST /api/auth/login
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Email and password are required.' });
        }

        const result = await pool.query(
            'SELECT id, username, email, password_hash, role, profile_picture FROM users WHERE email = $1',
            [email]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({ success: false, message: 'Invalid email or password.' });
        }

        const user = result.rows[0];
        const isMatch = await bcrypt.compare(password, user.password_hash);

        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid email or password.' });
        }

        const token = generateToken({ id: user.id, role: user.role });
        const { password_hash, ...userWithoutPassword } = user;

        console.log(`✅ User logged in: ${user.username}`);
        return res.status(200).json({ success: true, token, user: userWithoutPassword });
    } catch (err) {
        console.error('Login error:', err.message);
        return res.status(500).json({ success: false, message: 'Server error during login.' });
    }
};

// POST /api/auth/admin-login
const adminLogin = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ success: false, message: 'Username and password are required.' });
        }

        const adminUsername = process.env.ADMIN_USERNAME;
        const adminPassword = process.env.ADMIN_PASSWORD;

        if (username !== adminUsername || password !== adminPassword) {
            return res.status(401).json({ success: false, message: 'Invalid admin credentials.' });
        }

        const token = generateToken({ id: 0, role: 'admin', username: adminUsername });

        console.log(`✅ Admin logged in: ${adminUsername}`);
        return res.status(200).json({
            success: true,
            token,
            user: { id: 0, username: adminUsername, role: 'admin' }
        });
    } catch (err) {
        console.error('Admin login error:', err.message);
        return res.status(500).json({ success: false, message: 'Server error during admin login.' });
    }
};

module.exports = { register, login, adminLogin };
