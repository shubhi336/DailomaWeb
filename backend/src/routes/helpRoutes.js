const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { createHelpRequest } = require('../controllers/helpController');

// Protected: logged-in users only
router.post('/', protect, createHelpRequest);

module.exports = router;
