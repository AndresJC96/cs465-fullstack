
const mongoose = require('mongoose');
require('./app_api/models/trips');

const Trip = mongoose.model('trips');

async function testInvalidUpdate() {
    const testCode = 'TESTUPDATE001';

    try {
        await mongoose.connect(
            'mongodb://127.0.0.1:27017/travlr'
        );

        const testTrip = await Trip.create({
            code: testCode,
            name: 'Update Test Trip',
            length: '3 days',
            start: new Date(),
            resort: 'Test Resort',
            perPerson: '500',
            image: 'test.jpg',
            description: 'Temporary update test'
        });

        console.log('Temporary trip created successfully.');

        try {
            await Trip.findOneAndUpdate(
                { _id: testTrip._id },
                { $set: { perPerson: '-200' } },
                { returnDocument: 'after', runValidators: true }
            );

            console.log('FAILED: Invalid update was accepted.');
        } catch (err) {
            if (err.name === 'ValidationError') {
                console.log('PASSED: Invalid update rejected.');
            } else {
                console.log('Unexpected error:', err.message);
            }
        }

        const savedTrip = await Trip.findById(testTrip._id);
        console.log('Price remaining in database:', savedTrip.perPerson);

    } catch (err) {
        console.error('Test error:', err.message);
    } finally {
        if (mongoose.connection.readyState === 1) {
            await Trip.deleteMany({ code: testCode });
        }
        await mongoose.disconnect();
    }
}

testInvalidUpdate();
