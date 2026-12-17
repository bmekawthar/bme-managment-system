const express = require('express');
const router = express.Router();

const authMiddleware = require('../Middleware/authMiddleware');
const { createInvitationController } = require('../Controllers/invitationController');

// Create Invitation
router.post('/createInvitation', authMiddleware, createInvitationController);

module.exports = router;