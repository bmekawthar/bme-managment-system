const { body } = require("express-validator");

// Add Equipment Validation
const addEquipmentValidation = [
    body("equipmentCode")
        .trim()
        .notEmpty()
        .withMessage("Equipment code is required"),

    body("equipmentName")
        .trim()
        .notEmpty()
        .withMessage("Equipment name is required"),

    body("category")
        .isIn(["Medical", "Electrical", "Mechanical"])
        .withMessage("Invalid equipment category"),

    body("serialNumber")
        .trim()
        .notEmpty()
        .withMessage("Serial number is required"),

    body("model")
        .trim()
        .notEmpty()
        .withMessage("Model is required"),

    body("manufacturer")
        .trim()
        .notEmpty()
        .withMessage("Manufacturer is required"),

    body("dateReceived")
        .notEmpty()
        .withMessage("Date received is required"),

    body("location")
        .trim()
        .notEmpty()
        .withMessage("Location is required"),

    body("status")
        .isIn(["Available", "In Use", "Under Maintenance", "Out of Service"])
        .withMessage("Invalid equipment status"),

    body("departmentId")
        .notEmpty()
        .withMessage("Department is required")
];

// Update Equipment Validation
const updateEquipmentValidation = [
    body("equipmentCode")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Equipment code cannot be empty"),

    body("equipmentName")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Equipment name cannot be empty"),

    body("category")
        .optional()
        .isIn(["Medical", "Electrical", "Mechanical"])
        .withMessage("Invalid equipment category"),

    body("serialNumber")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Serial number cannot be empty"),

    body("model")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Model cannot be empty"),

    body("manufacturer")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Manufacturer cannot be empty"),

    body("dateReceived")
        .optional()
        .notEmpty()
        .withMessage("Date received cannot be empty"),

    body("location")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Location cannot be empty"),

    body("status")
        .optional()
        .isIn(["Available", "In Use", "Under Maintenance", "Out of Service"])
        .withMessage("Invalid equipment status"),

    body("departmentId")
        .optional()
        .notEmpty()
        .withMessage("Department cannot be empty")
];

module.exports = {
    addEquipmentValidation,
    updateEquipmentValidation
};