const { check } = require('express-validator');

const insertUserValidation = [
    check('firstName')
        .notEmpty()
        .withMessage('First name is required'),

    check('lastName')
        .notEmpty()
        .withMessage('Last name is required'),

    check('email')
        .notEmpty()
        .withMessage('Email is required')
        .isEmail()
        .withMessage('Wrong email format'),

    check('phoneNumber')
        .notEmpty()
        .withMessage('Phone number is required')
        .matches(/^\+?[1-9]\d{1,14}$/)
        .withMessage('Invalid phone number format'),

    check('password')
        .notEmpty()
        .withMessage('Password is required')
        .isLength({ min: 6 })
        .withMessage('Your password is too short')
        .isStrongPassword()
        .withMessage('Password must contain lowercase, uppercase, numbers and special characters'),

    check('confirmPassword')
        .notEmpty()
        .withMessage('Confirm password is required')
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error('Passwords do not match');
            }
            return true;
        }),

    check('invitationCode')
        .notEmpty()
        .withMessage('Invitation code is required')
];

const loginUserValidation = [
    check('email')
        .notEmpty()
        .withMessage('Email is required')
        .isEmail()
        .withMessage('Wrong email format'),

    check('password')
        .notEmpty()
        .withMessage('Password is required')
];

module.exports = {
    insertUserValidation,
    loginUserValidation
};