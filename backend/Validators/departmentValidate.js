const { body } = require('express-validator');

// Validate Department Name
const departmentValidator = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Department name is required')
];

module.exports = departmentValidator;