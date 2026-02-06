const express = require('express');
const router = express.Router();
const ForecastController = require('../controllers/ForecastController');

router.get('/', ForecastController.get);

module.exports = router;
