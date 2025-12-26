const { pool } = require('../config/db');

// POST /api/help  — user submits a help request
const createHelpRequest = async (req, res) => {
    try {
        const { email, message } = req.body;
        if (!email || !message) {
            return res.status(400).json({ success: false, message: 'Email and message are required.' });
        }

        const userId = req.user?.id || null;
        const username = req.user?.username || null;

        const result = await pool.query(
            `INSERT INTO help_requests (user_id, username, email, message)
       VALUES ($1, $2, $3, $4) RETURNING *`,
            [userId, username, email, message]
        );

        return res.status(201).json({ success: true, message: 'Help request submitted successfully!', data: result.rows[0] });
    } catch (err) {
        console.error('createHelpRequest error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to submit help request.' });
    }
};

// GET /api/admin/help — admin views all open help requests
const getAllHelpRequests = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT * FROM help_requests WHERE status != 'closed' ORDER BY created_at DESC`
        );
        return res.status(200).json({ success: true, data: result.rows });
    } catch (err) {
        console.error('getAllHelpRequests error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to fetch help requests.' });
    }
};

// PATCH /api/admin/help/:id/respond — admin responds to a request
const respondToHelpRequest = async (req, res) => {
    try {
        const { id } = req.params;
        const { response } = req.body;

        if (!response || !response.trim()) {
            return res.status(400).json({ success: false, message: 'Response text is required.' });
        }

        const result = await pool.query(
            `UPDATE help_requests SET admin_response=$1, status='responded'
       WHERE id=$2 RETURNING *`,
            [response, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Help request not found.' });
        }

        return res.status(200).json({ success: true, message: 'Response sent.', data: result.rows[0] });
    } catch (err) {
        console.error('respondToHelpRequest error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to send response.' });
    }
};

// DELETE /api/admin/help/:id — admin closes/dismisses a request
const closeHelpRequest = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            `UPDATE help_requests SET status='closed' WHERE id=$1 RETURNING *`,
            [id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Help request not found.' });
        }
        return res.status(200).json({ success: true, message: 'Help request closed.' });
    } catch (err) {
        console.error('closeHelpRequest error:', err.message);
        return res.status(500).json({ success: false, message: 'Failed to close request.' });
    }
};

module.exports = { createHelpRequest, getAllHelpRequests, respondToHelpRequest, closeHelpRequest };
