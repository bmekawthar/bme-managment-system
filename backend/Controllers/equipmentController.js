const { validationResult } = require("express-validator");

const equipmentServices = require("../Services/equipmentServices");

// Add Equipment
const addEquipmentController = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                error: errors.array(),
                message: "Validation error"
            });
        }

        const equipment = await equipmentServices.addEquipment(req.body);

        res.status(201).json({
            success: true,
            message: "Equipment added successfully",
            equipment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Equipments
const getEquipmentsController = async (req, res) => {
    try {
        const equipments = await equipmentServices.getEquipments();

        res.status(200).json({
            success: true,
            equipments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Equipment
const updateEquipmentController = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                error: errors.array(),
                message: "Validation error"
            });
        }

        const equipment = await equipmentServices.updateEquipment(
            req.params.id,
            req.body
        );

        if (!equipment) {
            return res.status(404).json({
                success: false,
                message: "Equipment not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Equipment updated successfully",
            equipment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Equipment
const deleteEquipmentController = async (req, res) => {
    try {
        const equipment = await equipmentServices.deleteEquipment(req.params.id);

        if (!equipment) {
            return res.status(404).json({
                success: false,
                message: "Equipment not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Equipment deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addEquipmentController,
    getEquipmentsController,
    updateEquipmentController,
    deleteEquipmentController
};