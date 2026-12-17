const { validationResult } = require("express-validator");

const {
    createPMSchedule
} = require("../Services/pmScheduleService");

const {
    getPMSchedules
} = require("../Services/pmQueryService");

const {
    createPMRecord,
    getPMRecords
} = require("../Services/pmRecordService");

// Create PM Schedule
const createPMScheduleController = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                error: errors.array(),
                message: "Validation error"
            });
        }

        const data = await createPMSchedule(req.body);

        res.status(201).json({
            success: true,
            message: "PM Schedule created successfully",
            data
        });
    } catch (error) {
        const statusCode = error.statusCode || 500;

        return res.status(statusCode).json({
            success: false,
            error: error.message,
            message: statusCode === 500 ? "Server error" : error.message
        });
    }
};

// Get PM Schedules
const getPMSchedulesController = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                error: errors.array(),
                message: "Validation error"
            });
        }

        const data = await getPMSchedules(req.query);

        res.status(200).json({
            success: true,
            message: "PM Schedules retrieved successfully",
            data
        });
    } catch (error) {
        const statusCode = error.statusCode || 500;

        return res.status(statusCode).json({
            success: false,
            error: error.message,
            message: statusCode === 500 ? "Server error" : error.message
        });
    }
};

// Create PM Record
const createPMRecordController = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                error: errors.array(),
                message: "Validation error"
            });
        }

        const data = await createPMRecord(req.body);

        res.status(201).json({
            success: true,
            message: "PM Record created successfully",
            data
        });
    } catch (error) {
        const statusCode = error.statusCode || 500;

        return res.status(statusCode).json({
            success: false,
            error: error.message,
            message: statusCode === 500 ? "Server error" : error.message
        });
    }
};

// Get PM Records
const getPMRecordsController = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                error: errors.array(),
                message: "Validation error"
            });
        }

        const data = await getPMRecords(req.query);

        res.status(200).json({
            success: true,
            message: "PM Records retrieved successfully",
            data
        });
    } catch (error) {
        const statusCode = error.statusCode || 500;

        return res.status(statusCode).json({
            success: false,
            error: error.message,
            message: statusCode === 500 ? "Server error" : error.message
        });
    }
};

module.exports = {
    createPMScheduleController,
    getPMSchedulesController,
    createPMRecordController,
    getPMRecordsController
};