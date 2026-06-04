const mongoose = require('./db');
const Trip = require('./travlr');
const fs = require('fs');
const path = require('path');

const tripsPath = path.join(__dirname, '..', '..', 'data', 'trips.json');
const trips = JSON.parse(fs.readFileSync(tripsPath, 'utf8'));

mongoose.connection.once('connected', async () => {
  try {
    console.log('Clearing existing trips...');
    await Trip.deleteMany({});

    console.log('Loading trips from trips.json...');
    await Trip.insertMany(trips);

    console.log(`${trips.length} trips added to MongoDB.`);
  } catch (err) {
    console.error('Error seeding database:', err);
  } finally {
    await mongoose.connection.close();
    console.log('Mongoose disconnected after seed operation.');
  }
});