const PMSchedule = require("../Models/pmSchedule");
require("../Models/equipment");

// Get PM Schedules
const getPMSchedules = async (query) => {
    const filter = {};

    // Filter by Next PM Date
    if (query.date) {
        if (
            !/^\d{4}-\d{2}-\d{2}$/.test(query.date) ||
            isNaN(new Date(`${query.date}T00:00:00.000Z`).getTime()) ||
            new Date(`${query.date}T00:00:00.000Z`).toISOString().slice(0, 10) !== query.date
        ) {
            const error = new Error("Invalid Filter Date");
            error.statusCode = 400;
            throw error;
        }

        const selectedDate = new Date(
            `${query.date}T00:00:00.000Z`
        );

        const nextDay = new Date(selectedDate);
        nextDay.setUTCDate(nextDay.getUTCDate() + 1);

        filter.nextPMDate = {
            $gte: selectedDate,
            $lt: nextDay
        };
    }

    const schedules = await PMSchedule.find(filter)
        .populate({
            path: "equipmentId",
            select: "equipmentName equipmentCode serialNumber departmentId",
            populate: {
                path: "departmentId",
                select: "name"
            }
        })
        .sort({ nextPMDate: 1 });

    return schedules.map((schedule) => {
        const item = schedule.toObject();
        const equipment = item.equipmentId;

        return {
            ...item,
            equipmentId: equipment ? equipment._id : null,
            equipmentName: equipment ? equipment.equipmentName : "",
            equipmentCode: equipment ? equipment.equipmentCode : "",
            serialNumber: equipment ? equipment.serialNumber : "",
            departmentName:
                equipment && equipment.departmentId
                    ? equipment.departmentId.name
                    : ""
        };
    });
};

module.exports = {
    getPMSchedules
};