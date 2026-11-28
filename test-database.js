
const mongoose = require('mongoose');
require('./app_api/models/trips');

const Trip = mongoose.model('trips');

async function testDuplicateCode() {
    try {
        await mongoose.connect(
            'mongodb://127.0.0.1:27017/travlr'
        );

        await Trip.init();

        const testTrip = {
            code: 'TESTDUP001',
            name: 'Database Test Trip',
            length: '3 days',
            start: new Date(),
            resort: 'Test Resort',
            perPerson: '500',
            image: 'test.jpg',
            description: 'Temporary database test'
        };

        // Remove any leftovers from a previous test
        await Trip.deleteMany({ code: testTrip.code });

        // Create the first trip
        await Trip.create(testTrip);
        console.log('First trip created successfully.');

        // Try to create another trip with the same code
        try {
            await Trip.create(testTrip);
            console.log('FAILED: Duplicate trip was accepted.');
        } catch (err) {
            if (err.code === 11000) {
                console.log(
                    'PASSED: Duplicate trip code rejected.'
                );
            } else {
                console.log('Unexpected error:', err.message);
            }
        }

    } catch (err) {
        console.error('Test error:', err);
    } finally {
        // Remove the temporary test trip
        if (mongoose.connection.readyState === 1) {
            await Trip.deleteMany({ code: 'TESTDUP001' });
        }
        await mongoose.disconnect();
    }
}

testDuplicateCode();
