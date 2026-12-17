const mongoose = require("mongoose");

const equipmentSchema = new mongoose.Schema(
    {
        equipmentCode: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },
        equipmentName: {
            type: String,
            required: true,
            trim: true
        },
        category: {
    type: String,
    enum: [
        "Medical",
        "Electrical",
        "Mechanical"
    ],
    required: true
},
        serialNumber: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },
        model: {
            type: String,
            required: true
        },
        manufacturer: {
            type: String,
            required: true
        },
        supplier: {
            type: String
        },
        dateReceived: {
            type: Date,
            required: true
        },
        location: {
            type: String,
            required: true
        },
        status: {
            type: String,
            enum: [
                "Available",
                "In Use",
                "Under Maintenance",
                "Out of Service"
            ],
            required: true
        },
        accessories: {
            type: String
        },
        warrantyExpiryDate: {
            type: Date
        },
        equipmentCost: {
            type: Number,
            min: 0
        },
        departmentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Department",
            required: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Equipment", equipmentSchema);