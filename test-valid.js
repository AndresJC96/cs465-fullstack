
const mongoose = require('mongoose');
require('./app_api/models/trips');

const Trip = mongoose.model('trips');

async function testValidTrip() {
    const testCode = 'TESTVALID001';
    let createdTripId = null;

    try {
        await mongoose.connect(
            'mongodb://127.0.0.1:27017/travlr'
        );

        const existing = await Trip.findOne({ code: testCode });

        if (existing) {
            console.log('Test code already exists. No changes made.');
            return;
        }

        const trip = await Trip.create({
            code: testCode,
            name: 'Valid Test Trip',
            length: '5 days',
            start: new Date(),
            resort: 'Test Resort',
            perPerson: '750.00',
            image: 'test.jpg',
            description: 'Temporary valid trip test'
        });

        createdTripId = trip._id;

        console.log('PASSED: Valid trip created.');

        const savedTrip = await Trip.findById(createdTripId);

        if (savedTrip && savedTrip.perPerson === '750.00') {
            console.log('PASSED: Valid trip retrieved.');
        } else {
            console.log('FAILED: Trip data did not match.');
        }

    } catch (err) {
        console.error('Test error:', err.message);
    } finally {
        if (mongoose.connection.readyState === 1) {
            if (createdTripId) {
                await Trip.deleteOne({ _id: createdTripId });
                console.log('Temporary test trip removed.');
            }

            await mongoose.disconnect();
        }
    }
}

testValidTrip();
