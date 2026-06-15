const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');

// Route to get all trips and add a trip
router
  .route('/trips')
  .get(tripsController.tripsList)
  .post(tripsController.tripsAddTrip);

// Route to get, update, or delete one trip by code
router
  .route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode)
  .put(tripsController.tripsUpdateTrip)
  .delete(tripsController.tripsDeleteTrip);

module.exports = router;