
const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

// Handle database errors
const handleDatabaseError = (res, err) => {
    if (err.code === 11000) {
        return res.status(409).json({
            message: 'A trip with this code already exists.'
        });
    }

    if (err.name === 'ValidationError' ||
        err.name === 'CastError') {
        return res.status(400).json({
            message: 'Invalid trip information.',
            errors: err.name === 'ValidationError'
                ? Object.values(err.errors).map(e => e.message)
                : [err.message]
        });
    }

    console.error('Database error:', err);
    return res.status(500).json({
        message: 'An unexpected database error occurred.'
    });
};

// GET: Retrieve all trips
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({}).exec();
        return res.status(200).json(trips);
    } catch (err) {
        return handleDatabaseError(res, err);
    }
};

// GET: Retrieve one trip by code
const tripsFindByCode = async (req, res) => {
    try {
        const trip = await Trip.findOne({
            code: req.params.tripCode
        }).exec();

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found.'
            });
        }

        return res.status(200).json(trip);
    } catch (err) {
        return handleDatabaseError(res, err);
    }
};

// POST: Add a new trip
const tripsAddTrip = async (req, res) => {
    try {
        const newTrip = await Trip.create({
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description
        });

        return res.status(201).json(newTrip);
    } catch (err) {
        return handleDatabaseError(res, err);
    }
};

// PUT: Update an existing trip
const tripsUpdateTrip = async (req, res) => {
    try {
        const updatedTrip = await Trip.findOneAndUpdate(
            { code: req.params.tripCode },
            {
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            },
            {
                returnDocument: 'after',
                runValidators: true
            }
        ).exec();

        if (!updatedTrip) {
            return res.status(404).json({
                message: 'Trip not found.'
            });
        }

        return res.status(200).json(updatedTrip);
    } catch (err) {
        return handleDatabaseError(res, err);
    }
};

// DELETE: Remove a trip
const tripsDeleteTrip = async (req, res) => {
    try {
        const deletedTrip = await Trip.findOneAndDelete({
            code: req.params.tripCode
        }).exec();

        if (!deletedTrip) {
            return res.status(404).json({
                message: 'Trip not found.'
            });
        }

        return res.status(200).json({
            message: 'Trip deleted successfully.'
        });
    } catch (err) {
        return handleDatabaseError(res, err);
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDeleteTrip
};
