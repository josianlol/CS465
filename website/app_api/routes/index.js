const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');

// Route to get all trips
router
  .route('/trips')
  .get(tripsController.tripsList);

// Route to get one trip by code
router
  .route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode);

module.exports = router;