const Equipment = require("../Models/equipment");

// Add Equipment
const addEquipment = async (equipmentData) => {
    try {
        const newEquipment = await Equipment.create(equipmentData);

        return {
            id: newEquipment._id
        };

    } catch (err) {
        throw err;
    }
};

// Get Equipments
const getEquipments = async () => {
    try {
        const equipments = await Equipment.find()
            .populate("departmentId", "name");

        return equipments;

    } catch (err) {
        throw err;
    }
};

// Update Equipment
const updateEquipment = async (id, equipmentData) => {
    try {
        const updatedEquipment = await Equipment.findByIdAndUpdate(
            id,
            equipmentData,
            { new: true, runValidators: true }
        );

        return updatedEquipment;

    } catch (err) {
        throw err;
    }
};

// Delete Equipment
const deleteEquipment = async (id) => {
    try {
        const deletedEquipment = await Equipment.findByIdAndDelete(id);
        return deletedEquipment;

    } catch (err) {
        throw err;
    }
};

module.exports = {
    addEquipment,
    getEquipments,
    updateEquipment,
    deleteEquipment
};