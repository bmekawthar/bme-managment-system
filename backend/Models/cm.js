const mongoose = require("mongoose");

// Spare Part Schema
const sparePartSchema = new mongoose.Schema(
    {
        partName: {
            type: String,
            required: true,
            trim: true
        },
        partNumber: {
            type: String,
            trim: true
        },
        quantity: {
            type: Number,
            required: true,
            min: 1
        },
        unitCost: {
            type: Number,
            required: true,
            min: 0
        },
        totalCost: {
            type: Number,
            required: true,
            min: 0
        }
    },
    { _id: false }
);

// Repair Report Schema
const repairReportSchema = new mongoose.Schema(
    {
        inspectionDiagnosis: {
            type: String,
            trim: true
        },
        correctiveActions: {
            type: String,
            trim: true
        },
        performedBy: {
            type: String,
            trim: true
        },
        equipmentReceivedBy: {
            type: String,
            trim: true
        },
        spareParts: {
            type: [sparePartSchema],
            default: []
        },
        totalPartsCost: {
            type: Number,
            min: 0,
            default: 0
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
            trim: true
        },
        completionDate: {
            type: Date
        }
    },
    { _id: false }
);

// CM Schema
const cmSchema = new mongoose.Schema(
    {
        equipment: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Equipment",
            required: true
        },
        faultDescription: {
            type: String,
            required: true,
            trim: true
        },
        reportedDate: {
            type: Date,
            required: true
        },
        reportedBy: {
            type: String,
            required: true,
            trim: true
        },
        assignedEngineer: {
            type: String,
            required: true,
            trim: true
        },
        status: {
            type: String,
            enum: [
                "Open",
                "In Progress",
                "Completed"
            ],
            default: "Open",
            required: true
        },
        report: {
            type: repairReportSchema,
            default: null
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("CM", cmSchema);