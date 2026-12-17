const { body, query } = require("express-validator");

// Create PM Schedule Validation
const createPMScheduleValidation = [
    body("equipmentId")
        .notEmpty()
        .withMessage("Equipment is required")
        .bail()
        .isMongoId()
        .withMessage("Invalid equipment ID"),

    body("lastPMDate")
        .notEmpty()
        .withMessage("Last PM date is required")
        .bail()
        .matches(/^\d{4}-\d{2}-\d{2}$/)
        .withMessage("Invalid last PM date")
        .bail()
        .isISO8601({ strict: true })
        .withMessage("Invalid last PM date"),

    body("pmInterval")
        .notEmpty()
        .withMessage("PM interval is required")
        .bail()
        .isIn(["weekly", "monthly", "3", "6", "12"])
        .withMessage("Invalid PM interval"),

    body("assignedEngineer")
        .trim()
        .notEmpty()
        .withMessage("Assigned engineer is required")
];

// Get PM Schedules Validation
const getPMSchedulesValidation = [
    query("date")
        .optional()
        .matches(/^\d{4}-\d{2}-\d{2}$/)
        .withMessage("Invalid filter date")
        .bail()
        .isISO8601({ strict: true })
        .withMessage("Invalid filter date")
];

// Create PM Record Validation
const createPMRecordValidation = [
    body("pmSchedule")
        .notEmpty()
        .withMessage("PM Schedule is required")
        .bail()
        .isMongoId()
        .withMessage("Invalid PM Schedule ID"),

    body("completionDate")
        .notEmpty()
        .withMessage("Completion date is required")
        .bail()
        .matches(/^\d{4}-\d{2}-\d{2}$/)
        .withMessage("Invalid completion date")
        .bail()
        .isISO8601({ strict: true })
        .withMessage("Invalid completion date"),

    body("performedBy")
        .trim()
        .notEmpty()
        .withMessage("Performed by is required"),

    body("workPerformed")
        .trim()
        .notEmpty()
        .withMessage("Work performed is required"),

    body("inspectionResults")
        .trim()
        .notEmpty()
        .withMessage("Inspection results are required"),

    body("overallResult")
        .notEmpty()
        .withMessage("Overall result is required")
        .bail()
        .isIn(["Satisfactory", "Needs Follow-up"])
        .withMessage("Invalid overall result")
];

// Get PM Records Validation
const getPMRecordsValidation = [
    query("equipmentId")
        .notEmpty()
        .withMessage("Equipment ID is required")
        .bail()
        .isMongoId()
        .withMessage("Invalid equipment ID")
];

module.exports = {
    createPMScheduleValidation,
    getPMSchedulesValidation,
    createPMRecordValidation,
    getPMRecordsValidation
};