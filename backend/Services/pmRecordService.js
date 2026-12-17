const mongoose = require("mongoose");

const PMSchedule = require("../Models/pmSchedule");
const PMRecord = require("../Models/pmRecord");

// Calculate Next PM Date
const calculateNextPMDate = (lastDate, interval) => {
    const date = new Date(lastDate);
    const originalDay = date.getUTCDate();

    if (interval === "weekly") {
        date.setUTCDate(date.getUTCDate() + 7);
    } else {
        let months = 0;

        if (interval === "monthly") {
            months = 1;
        } else if (["3", "6", "12"].includes(interval)) {
            months = Number(interval);
        } else {
            const error = new Error("Invalid PM Interval");
            error.statusCode = 400;
            throw error;
        }

        date.setUTCDate(1);
        date.setUTCMonth(date.getUTCMonth() + months);

        const lastDay = new Date(
            Date.UTC(
                date.getUTCFullYear(),
                date.getUTCMonth() + 1,
                0
            )
        ).getUTCDate();

        date.setUTCDate(Math.min(originalDay, lastDay));
    }

    return date;
};

// Create PM Record
const createPMRecord = async (data) => {
    const {
        pmSchedule,
        completionDate,
        performedBy,
        workPerformed,
        inspectionResults,
        findings,
        actionsTaken,
        recommendations,
        additionalNotes,
        overallResult
    } = data;

    if (!mongoose.Types.ObjectId.isValid(pmSchedule)) {
        const error = new Error("Invalid PM Schedule ID");
        error.statusCode = 400;
        throw error;
    }

    const schedule = await PMSchedule.findById(pmSchedule);

    if (!schedule) {
        const error = new Error("PM Schedule not found");
        error.statusCode = 404;
        throw error;
    }

    if (
        typeof completionDate !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(completionDate) ||
        isNaN(new Date(`${completionDate}T00:00:00.000Z`).getTime()) ||
        new Date(`${completionDate}T00:00:00.000Z`).toISOString().slice(0, 10) !== completionDate
    ) {
        const error = new Error("Invalid Completion Date");
        error.statusCode = 400;
        throw error;
    }

    const lastPMDate = new Date(
        `${completionDate}T00:00:00.000Z`
    );

    const nextPMDate = calculateNextPMDate(
        lastPMDate,
        schedule.pmInterval
    );

    const record = await PMRecord.create({
        pmSchedule,
        completionDate: lastPMDate,
        performedBy,
        workPerformed,
        inspectionResults,
        findings,
        actionsTaken,
        recommendations,
        additionalNotes,
        overallResult
    });

    schedule.lastPMDate = lastPMDate;
    schedule.nextPMDate = nextPMDate;

    await schedule.save();

    return record;
};

// Get PM Records
const getPMRecords = async (query) => {
    const { equipmentId } = query;

    if (!mongoose.Types.ObjectId.isValid(equipmentId)) {
        const error = new Error("Invalid Equipment ID");
        error.statusCode = 400;
        throw error;
    }

    const schedule = await PMSchedule.findOne({ equipmentId });

    if (!schedule) {
        return [];
    }

    const records = await PMRecord.find({
        pmSchedule: schedule._id
    }).sort({ completionDate: -1 });

    return records;
};

module.exports = {
    createPMRecord,
    getPMRecords
};