const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// Method to authenticate JWT
function authenticateJWT(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    console.log('Authorization header required but not present.');
    return res.sendStatus(401);
  }

  const headers = authHeader.split(' ');

  if (headers.length !== 2 || headers[0] !== 'Bearer') {
    console.log('Authorization header must use Bearer token format.');
    return res.sendStatus(401);
  }

  const token = headers[1];

  if (!token) {
    console.log('Bearer token is missing.');
    return res.sendStatus(401);
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, verified) => {
    if (err) {
      console.log('Token validation error.');
      return res.sendStatus(401);
    }

    req.auth = verified;
    next();
  });
}

// Route for user registration
router
  .route('/register')
  .post(authController.register);

// Route for user login
router
  .route('/login')
  .post(authController.login);

// Route to get all trips and add a trip
router
  .route('/trips')
  .get(tripsController.tripsList)
  .post(authenticateJWT, tripsController.tripsAddTrip);

// Route to get, update, or delete one trip by code
router
  .route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode)
  .put(authenticateJWT, tripsController.tripsUpdateTrip)
  .delete(authenticateJWT, tripsController.tripsDeleteTrip);

module.exports = router;