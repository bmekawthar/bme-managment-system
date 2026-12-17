const mongoose = require('mongoose');

const invitationCodeSchema = new mongoose.Schema({

    code: {
        type: String,
        required: true,
        unique: true
    },

    status: {
        type: String,
        enum: ['pending', 'used', 'expired'],
        required: true,
        default: 'pending'
    },

    expiresAt: {
        type: Date,
        required: true
    }

}, {
    timestamps: true
});

const InvitationCode = mongoose.model('InvitationCode', invitationCodeSchema);

module.exports = InvitationCode;