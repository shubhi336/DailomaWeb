const { pool } = require('../config/db');
const fs = require('fs');
const path = require('path');

// GET /api/profile — get current user profile
const getProfile = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, username, email, role, profile_picture, created_at FROM users WHERE id = $1',
            [req.user.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'User not found.' });
        }
        return res.status(200).json({ success: true, data: result.rows[0] });
    } catch (err) {
        console.error('getProfile error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch profile.' });
    }
};

// PATCH /api/profile — update username or email
const updateProfile = async (req, res) => {
    try {
        const { username, email } = req.body;
        if (!username && !email) {
            return res.status(400).json({ success: false, message: 'Provide username or email to update.' });
        }

        // Check if new username/email is already taken by someone else
        if (username) {
            const check = await pool.query(
                'SELECT id FROM users WHERE username = $1 AND id != $2',
                [username, req.user.id]
            );
            if (check.rows.length > 0) {
                return res.status(409).json({ success: false, message: 'Username already taken.' });
            }
        }
        if (email) {
            const check = await pool.query(
                'SELECT id FROM users WHERE email = $1 AND id != $2',
                [email, req.user.id]
            );
            if (check.rows.length > 0) {
                return res.status(409).json({ success: false, message: 'Email already in use.' });
            }
        }

        const current = await pool.query('SELECT username, email FROM users WHERE id = $1', [req.user.id]);
        const newUsername = username || current.rows[0].username;
        const newEmail = email || current.rows[0].email;

        const result = await pool.query(
            `UPDATE users SET username=$1, email=$2 WHERE id=$3
       RETURNING id, username, email, role, profile_picture, created_at`,
            [newUsername, newEmail, req.user.id]
        );

        return res.status(200).json({ success: true, message: 'Profile updated successfully.', data: result.rows[0] });
    } catch (err) {
        console.error('updateProfile error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to update profile.' });
    }
};

// PUT /api/profile/picture — Upload profile picture
const uploadProfilePicture = async (req, res) => {
    try {
        // Check if file was uploaded
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'No file uploaded.' });
        }

        // Get current user's profile to find old picture for deletion
        const currentUser = await pool.query(
            'SELECT profile_picture FROM users WHERE id = $1',
            [req.user.id]
        );

        if (currentUser.rows.length === 0) {
            // Clean up uploaded file if user not found
            fs.unlinkSync(req.file.path);
            return res.status(404).json({ success: false, message: 'User not found.' });
        }

        // Delete old profile picture if exists
        const oldProfilePicture = currentUser.rows[0].profile_picture;
        if (oldProfilePicture) {
            const oldFilePath = path.join(__dirname, '../../public/uploads', path.basename(oldProfilePicture));
            try {
                if (fs.existsSync(oldFilePath)) {
                    fs.unlinkSync(oldFilePath);
                }
            } catch (err) {
                console.warn('Failed to delete old profile picture:', err.message);
            }
        }

        // Store file path relative to public folder (for serving)
        const profilePicturePath = `/uploads/${req.file.filename}`;

        // Update database
        const result = await pool.query(
            'UPDATE users SET profile_picture = $1 WHERE id = $2 RETURNING id, username, email, role, profile_picture, created_at',
            [profilePicturePath, req.user.id]
        );

        return res.status(200).json({
            success: true,
            message: 'Profile picture uploaded successfully.',
            data: result.rows[0]
        });
    } catch (err) {
        // Clean up uploaded file on error
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        console.error('uploadProfilePicture error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to upload profile picture.' });
    }
};

module.exports = { getProfile, updateProfile, uploadProfilePicture };
