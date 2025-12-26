const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { getProfile, updateProfile, uploadProfilePicture } = require('../controllers/profileController');

router.get('/', protect, getProfile);
router.patch('/', protect, updateProfile);
router.put('/picture', protect, upload.single('profilePicture'), uploadProfilePicture);

module.exports = router;
