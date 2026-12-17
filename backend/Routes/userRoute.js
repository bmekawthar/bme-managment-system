const express = require('express');
const router = express.Router();

const { insertUserValidation, loginUserValidation } = require('../Validators/userValidate');

const {
    insertUserController,
    loginUserController,
    logoutUserController
} = require('../Controllers/userControllers');

const authMiddleware = require('../Middleware/authMiddleware');

// Sign Up
router.post('/signup', insertUserValidation, insertUserController);

// Sign In
router.post('/signin', loginUserValidation, loginUserController);

// Logout
router.post('/logout', logoutUserController);

// Check Login
router.get('/me', authMiddleware, (req, res) => {
    res.status(200).json({
        success: true,
        data: req.user,
        message: "User authenticated successfully"
    });
});

module.exports = router;