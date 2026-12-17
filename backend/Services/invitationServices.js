const crypto = require('crypto');
const InvitationCode = require('../Models/invitationCode');

const createInvitation = async () => {
    try {
        // Generate a new invitation code
        const code = crypto.randomBytes(6).toString('hex').toUpperCase();

        // Set expiration date after 24 hours
        const expiresAt = new Date();
        expiresAt.setHours(expiresAt.getHours() + 24);

        // Save invitation code
        const newInvitation = await InvitationCode.create({
            code,
            expiresAt
        });

        return {
            id: newInvitation._id,
            code: newInvitation.code,
            expiresAt: newInvitation.expiresAt
        };

    } catch (error) {
        throw error;
    }
};

module.exports = {
    createInvitation
};