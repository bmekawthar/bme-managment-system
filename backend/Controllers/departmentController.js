const { validationResult } = require('express-validator');

const {
    addDepartment,
    getDepartments
} = require('../Services/departmentServices');


// Add Department
const addDepartmentController = async (req, res) => {
    try {
        // Check validation errors
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const response = await addDepartment(req.body.name);

        res.status(201).json({
            success: true,
            data: response,
            message: 'Department added successfully'
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// Get All Departments
const getDepartmentsController = async (req, res) => {
    try {
        const departments = await getDepartments();

        res.status(200).json({
            success: true,
            data: departments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};


module.exports = {
    addDepartmentController,
    getDepartmentsController
};