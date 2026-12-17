 const { body, param } = require("express-validator");

// Add CM Validation
const addCMValidation = [
    body("equipmentId")
        .notEmpty()
        .withMessage("Equipment is required")
        .bail()
        .isMongoId()
        .withMessage("Invalid equipment ID"),

    body("faultDescription")
        .trim()
        .notEmpty()
        .withMessage("Fault description is required"),

    body("reportedDate")
        .notEmpty()
        .withMessage("Reported date is required")
        .bail()
        .isISO8601()
        .withMessage("Invalid reported date"),

    body("reportedBy")
        .trim()
        .notEmpty()
        .withMessage("Reported by is required"),

    body("assignedEngineer")
        .trim()
        .notEmpty()
        .withMessage("Assigned engineer is required")
];

// Update CM Validation
const updateCMValidation = [
    param("id")
        .isMongoId()
        .withMessage("Invalid CM ID"),

    body("status")
        .notEmpty()
        .withMessage("CM status is required")
        .bail()
        .isIn(["In Progress", "Completed"])
        .withMessage("Invalid CM status"),

    // Required fields when completing CM
    body("report.inspectionDiagnosis")
        .if(body("status").equals("Completed"))
        .trim()
        .notEmpty()
        .withMessage("Inspection diagnosis is required"),

    body("report.correctiveActions")
        .if(body("status").equals("Completed"))
        .trim()
        .notEmpty()
        .withMessage("Corrective actions are required"),

    body("report.performedBy")
        .if(body("status").equals("Completed"))
        .trim()
        .notEmpty()
        .withMessage("Performed by is required"),

    body("report.receivedBy")
        .if(body("status").equals("Completed"))
        .trim()
        .notEmpty()
        .withMessage("Equipment received by is required"),

    body("report.overallResult")
        .if(body("status").equals("Completed"))
        .notEmpty()
        .withMessage("Overall result is required")
        .bail()
        .isIn([
            "Successful",
            "Partially Successful",
            "Unsuccessful"
        ])
        .withMessage("Invalid overall result"),

    body("report.completionDate")
        .if(body("status").equals("Completed"))
        .notEmpty()
        .withMessage("Completion date is required")
        .bail()
        .isISO8601()
        .withMessage("Invalid completion date"),

    // Spare Parts Validation
    body("report.spareParts")
        .optional()
        .isArray()
        .withMessage("Spare parts must be an array"),

    body("report.spareParts.*.partName")
        .if((value, { req }) =>
            req.body.report &&
            Array.isArray(req.body.report.spareParts)
        )
        .trim()
        .notEmpty()
        .withMessage("Spare part name is required"),

    body("report.spareParts.*.quantity")
        .if((value, { req }) =>
            req.body.report &&
            Array.isArray(req.body.report.spareParts)
        )
        .isInt({ min: 1 })
        .withMessage("Spare part quantity must be at least 1"),

    body("report.spareParts.*.unitCost")
        .if((value, { req }) =>
            req.body.report &&
            Array.isArray(req.body.report.spareParts)
        )
        .isFloat({ min: 0 })
        .withMessage("Invalid spare part unit cost"),

    body("report.spareParts.*.totalCost")
        .if((value, { req }) =>
            req.body.report &&
            Array.isArray(req.body.report.spareParts)
        )
        .isFloat({ min: 0 })
        .withMessage("Invalid spare part total cost"),

    body("report.totalPartsCost")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Invalid total parts cost")
];

module.exports = {
    addCMValidation,
    updateCMValidation
};