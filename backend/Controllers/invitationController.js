const { createInvitation } = require('../Services/invitationServices');

const createInvitationController = async (req, res) => {
    try {
        // Check if the user is Admin
        if (!req.user || req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Access denied. Admin only.'
            });
        }

        const response = await createInvitation();

        res.status(201).json({
            success: true,
            data: response,
            message: 'Invitation code created successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message,
            message: 'Server error'
        });
    }
};

module.exports = {
    createInvitationController
};