const mongoose = require("mongoose");

const pmScheduleSchema = new mongoose.Schema(
    {
        equipmentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Equipment",
            required: true,
            unique: true
        },

        lastPMDate: {
            type: Date,
            required: true
        },

        nextPMDate: {
            type: Date,
            required: true
        },

        pmInterval: {
            type: String,
            enum: ["weekly", "monthly", "3", "6", "12"],
            required: true
        },

        assignedEngineer: {
            type: String,
            required: true,
            trim: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("PMSchedule", pmScheduleSchema);