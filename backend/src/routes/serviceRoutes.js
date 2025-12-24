const express = require('express');
const router = express.Router();
const { getCaterers, getVenues, getDecorators, getCars } = require('../controllers/servicesController');

// Public — no auth required to browse services
router.get('/caterers', getCaterers);
router.get('/venues', getVenues);
router.get('/decorators', getDecorators);
router.get('/cars', getCars);

module.exports = router;
