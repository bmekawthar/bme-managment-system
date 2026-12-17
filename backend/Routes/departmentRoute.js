const express = require('express');
const router = express.Router();

const authMiddleware = require('../Middleware/authMiddleware');

const departmentValidator = require('../Validators/departmentValidate');

const {
    addDepartmentController,
    getDepartmentsController
} = require('../Controllers/departmentController');


// Add Department
router.post('/addDepartment', authMiddleware, departmentValidator, addDepartmentController);

// Get All Departments
router.get('/getDepartments', authMiddleware, getDepartmentsController);


module.exports = router;