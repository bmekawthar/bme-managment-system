const mongoose = require("mongoose");

const pmRecordSchema = new mongoose.Schema(
    {
        pmSchedule: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "PMSchedule",
            required: true
        },

        completionDate: {
            type: Date,
            required: true
        },

        performedBy: {
            type: String,
            required: true,
            trim: true
        },

        workPerformed: {
            type: String,
            required: true,
            trim: true
        },

        inspectionResults: {
            type: String,
            required: true,
            trim: true
        },

        findings: {
            type: String,
            trim: true
        },

        actionsTaken: {
            type: String,
            trim: true
        },

        recommendations: {
            type: String,
            trim: true
        },

        additionalNotes: {
            type: String,
            trim: true
        },

        overallResult: {
            type: String,
            enum: ["Satisfactory", "Needs Follow-up"],
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("PMRecord", pmRecordSchema);