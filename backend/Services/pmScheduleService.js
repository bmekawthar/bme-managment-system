const mongoose = require("mongoose");

const PMSchedule = require("../Models/pmSchedule");
const Equipment = require("../Models/equipment");

// Calculate Next PM Date
const calculateNextPMDate = (lastDate, interval) => {
    const date = new Date(`${lastDate}T00:00:00.000Z`);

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

// Create PM Schedule
const createPMSchedule = async (data) => {
    const {
        equipmentId,
        lastPMDate,
        pmInterval,
        assignedEngineer
    } = data;

    if (!mongoose.Types.ObjectId.isValid(equipmentId)) {
        const error = new Error("Invalid Equipment ID");
        error.statusCode = 400;
        throw error;
    }

    const equipment = await Equipment.findById(equipmentId);

    if (!equipment) {
        const error = new Error("Equipment not found");
        error.statusCode = 404;
        throw error;
    }

    const existingSchedule = await PMSchedule.findOne({ equipmentId });

    if (existingSchedule) {
        const error = new Error("PM Schedule already exists");
        error.statusCode = 400;
        throw error;
    }

    if (!lastPMDate || !assignedEngineer) {
        const error = new Error("Please provide all required fields");
        error.statusCode = 400;
        throw error;
    }

    if (
        typeof lastPMDate !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(lastPMDate) ||
        isNaN(new Date(`${lastPMDate}T00:00:00.000Z`).getTime()) ||
        new Date(`${lastPMDate}T00:00:00.000Z`).toISOString().slice(0, 10) !== lastPMDate
    ) {
        const error = new Error("Invalid Last PM Date");
        error.statusCode = 400;
        throw error;
    }

    if (!["weekly", "monthly", "3", "6", "12"].includes(pmInterval)) {
        const error = new Error("Invalid PM Interval");
        error.statusCode = 400;
        throw error;
    }

    const nextPMDate = calculateNextPMDate(
        lastPMDate,
        pmInterval
    );

    const schedule = await PMSchedule.create({
        equipmentId,
        lastPMDate: new Date(`${lastPMDate}T00:00:00.000Z`),
        nextPMDate,
        pmInterval,
        assignedEngineer
    });

    return schedule;
};

module.exports = {
    createPMSchedule
};