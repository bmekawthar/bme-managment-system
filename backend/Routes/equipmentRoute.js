const express = require("express");
const router = express.Router();

const {
    addEquipmentController,
    getEquipmentsController,
    updateEquipmentController,
    deleteEquipmentController
} = require("../Controllers/equipmentController");

const {
    addEquipmentValidation,
    updateEquipmentValidation
} = require("../Validators/equipmentValidate");

const authMiddleware = require("../Middleware/authMiddleware");

// Add Equipment
router.post(
    "/addEquipment",
    authMiddleware,
    addEquipmentValidation,
    addEquipmentController
);

// Get Equipments
router.get(
    "/getEquipments",
    authMiddleware,
    getEquipmentsController
);

// Update Equipment
router.put(
    "/updateEquipment/:id",
    authMiddleware,
    updateEquipmentValidation,
    updateEquipmentController
);

// Delete Equipment
router.delete(
    "/deleteEquipment/:id",
    authMiddleware,
    deleteEquipmentController
);

module.exports = router;