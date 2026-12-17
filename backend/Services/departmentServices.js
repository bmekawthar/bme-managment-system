const Department = require('../Models/department');

// Add Department
const addDepartment = async (name) => {
    try {
        // Check if department already exists
        const existingDepartment = await Department.findOne({
            name: { $regex: new RegExp('^' + name + '$', 'i') }
        });

        if (existingDepartment) {
            throw new Error('Department already exists');
        }

        // Save new department
        const newDepartment = await Department.create({
            name
        });

        return {
            id: newDepartment._id
        };

    } catch (error) {
        throw error;
    }
};


// Get All Departments
const getDepartments = async () => {
    try {
        const departments = await Department.find();

        return departments;

    } catch (error) {
        throw error;
    }
};


module.exports = {
    addDepartment,
    getDepartments
};