const { validationResult } = require("express-validator");

const cmServices = require("../Services/cmServices");

// Add CM
const addCMController = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                error: errors.array(),
                message: "Validation error"
            });
        }

        const cm = await cmServices.addCM(req.body);

        return res.status(201).json({
            success: true,
            message: "CM fault added successfully",
            cm
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message
        });
    }
};

// Get CMs
const getCMsController = async (req, res) => {
    try {
        const cms = await cmServices.getCMs();

        return res.status(200).json({
            success: true,
            cms
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update CM
const updateCMController = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                error: errors.array(),
                message: "Validation error"
            });
        }

        const cm = await cmServices.updateCM(
            req.params.id,
            req.body
        );

        if (!cm) {
            return res.status(404).json({
                success: false,
                message: "CM record not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "CM record updated successfully",
            cm
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addCMController,
    getCMsController,
    updateCMController
};