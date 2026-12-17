const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    firstName: {
        type: String,
        required: true
    },

    lastName: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    phoneNumber: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ['admin', 'engineer'],
        required: true,
        default: 'engineer'
    },

    status: {
        type: String,
        enum: ['active', 'inactive'],
        required: true,
        default: 'active'
    }

}, {
    timestamps: true
});

const User = mongoose.model('User', userSchema);

module.exports = User;