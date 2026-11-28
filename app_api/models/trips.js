
const mongoose = require('mongoose');

// Define the trip schema with stronger validation
const tripSchema = new mongoose.Schema({
    code: {
        type: String,
        required: true,
        unique: true,
        index: true,
        trim: true,
        uppercase: true,
        minlength: 5,
        maxlength: 20
    },
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 3
    },
    length: {
        type: String,
        required: true,
        trim: true
    },
    start: {
        type: Date,
        required: true
    },
    resort: {
        type: String,
        required: true,
        trim: true
    },
    perPerson: {
        type: String,
        required: true,
        validate: {
            validator: function(value) {
                const price = Number(value);
                return (
                    typeof value === 'string' &&
                    value.trim() !== '' &&
                    Number.isFinite(price) &&
                    price > 0
                );
            },
            message: 'Price must be a valid positive number.'
        }
    },
    image: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    }
});

// Register the model
mongoose.model('trips', tripSchema);
