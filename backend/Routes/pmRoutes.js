const express = require("express");
const router = express.Router();

const {
    createPMScheduleController,
    getPMSchedulesController,
    createPMRecordController,
    getPMRecordsController
} = require("../Controllers/pmController");

const {
    createPMScheduleValidation,
    getPMSchedulesValidation,
    createPMRecordValidation,
    getPMRecordsValidation
} = require("../Validators/pmValidator");

const authMiddleware = require("../Middleware/authMiddleware");

// Create PM Schedule
router.post(
    "/schedules",
    authMiddleware,
    createPMScheduleValidation,
    createPMScheduleController
);

// Get PM Schedules
router.get(
    "/schedules",
    authMiddleware,
    getPMSchedulesValidation,
    getPMSchedulesController
);

// Create PM Record
router.post(
    "/records",
    authMiddleware,
    createPMRecordValidation,
    createPMRecordController
);

// Get PM Records
router.get(
    "/records",
    authMiddleware,
    getPMRecordsValidation,
    getPMRecordsController
);

module.exports = router;