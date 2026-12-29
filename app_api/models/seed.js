// Bring in our environment file, so DB_HOST is respected
require('dotenv').config();

//Bring in the DB connection and trip schema
const Mongoose = require('./db');
const Trip = require('./travlr');

//Read seed data from json file
var fs = require('fs');
var trips = JSON.parse(fs.readFileSync(require('path').join(__dirname, '..', '..', 'data', 'trips.json'), 'utf8'));

//delete any existing records, then insert seed data
const seedDB = async () => {
    await Trip.deleteMany({});
    await Trip.insertMany(trips);
};

//Close the MongoDB connection and exit
seedDB()
    .then(() => console.log(`Seeded ${trips.length} trips`))
    .catch(err => {
        console.error('Seeding failed:', err);
        process.exitCode = 1;
    })
    .finally(async () => {
        await Mongoose.connection.close();
        process.exit();
    });
