const { validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const { insertUser, loginUser } = require('../Services/userServices');

// Sign Up
const insertUserController = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                error: errors.array(),
                message: "Validation error"
            });
        }

        const { firstName, lastName, email, password, phoneNumber, invitationCode } = req.body;

        const response = await insertUser(firstName, lastName, email, password, phoneNumber, invitationCode);

        return res.status(201).json({
            success: true,
            data: response,
            message: "Engineer account created successfully"
        });

    } catch (error) {
        const signupErrors = {
            'Invalid invitation code': 400,
            'Invitation code is not available': 409,
            'Invitation code has expired': 400,
            'Email is already registered': 409,
            'Phone number is already registered': 409
        };

        const statusCode = signupErrors[error.message];

        if (statusCode) {
            return res.status(statusCode).json({
                success: false,
                error: error.message,
                message: error.message
            });
        }

        console.error("SIGNUP ERROR:", error);

        return res.status(500).json({
            success: false,
            error: "Internal server error",
            message: "Server error"
        });
    }
};


// Login
const loginUserController = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                error: errors.array(),
                message: "Validation error"
            });
        }

        if (!process.env.JWT_SECRET) {
            return res.status(500).json({
                success: false,
                message: "Authentication configuration error"
            });
        }

        const { email, password } = req.body;

        const user = await loginUser(email, password);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1d'
            }
        );

        res.cookie('token', token, {
            httpOnly: true,
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'Strict',
            maxAge: 24 * 60 * 60 * 1000,
            secure: process.env.NODE_ENV === 'production'
        });

        return res.status(200).json({
            success: true,
            data: user,
            message: "Login successful"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// Logout
const logoutUserController = (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'Strict',
        secure: process.env.NODE_ENV === 'production'
    });

    return res.status(200).json({
        success: true,
        message: "Logout successful"
    });
};


module.exports = {
    insertUserController,
    loginUserController,
    logoutUserController
};