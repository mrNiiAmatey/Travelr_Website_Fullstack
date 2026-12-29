const Trip = require('../models/travlr');

// Only these fields can be set by a client.
const pickTripFields = (body) => ({
    code: body.code,
    name: body.name,
    length: body.length,
    start: body.start,
    resort: body.resort,
    perPerson: body.perPerson,
    image: body.image,
    description: body.description,
});

// Send a 400 for bad input, 500 for anything else.
const handleError = (res, err) => {
    if (err.name === 'ValidationError' || err.name === 'CastError') {
        return res.status(400).json({ message: err.message });
    }
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
};

// GET /api/trips - list all trips
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({}).exec();
        return res.status(200).json(trips);
    } catch (err) {
        return handleError(res, err);
    }
};

// GET /api/trips/:tripCode - a single trip (returned as a one-item array, which the admin app expects)
const tripsFindByCode = async (req, res) => {
    try {
        const trip = await Trip.findOne({ code: req.params.tripCode }).exec();
        if (!trip) {
            return res.status(404).json({ message: 'Trip not found' });
        }
        return res.status(200).json([trip]);
    } catch (err) {
        return handleError(res, err);
    }
};

// POST /api/trips - add a trip (auth required)
const tripsAddTrip = async (req, res) => {
    try {
        const trip = await Trip.create(pickTripFields(req.body));
        return res.status(201).json(trip);
    } catch (err) {
        return handleError(res, err);
    }
};

// PUT /api/trips/:tripCode - update a trip (auth required)
const tripsUpdateTrip = async (req, res) => {
    try {
        const trip = await Trip.findOneAndUpdate(
            { code: req.params.tripCode },
            pickTripFields(req.body),
            { new: true, runValidators: true }
        ).exec();

        if (!trip) {
            return res.status(404).json({ message: 'Trip not found' });
        }
        return res.status(200).json(trip);
    } catch (err) {
        return handleError(res, err);
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip
};
