import axios from "axios";
import { removeFavorite } from "../Utils/favoriteUtils";

const REACT_APP_API_URL = "https://bme-managment-system.onrender.com";

function useEquipmentActions({
  setEquipment,
  newEquipment,
  editingEquipmentId,
  selectedDepartment,
  resetEquipmentForm,
  favorites,
  setFavorites,
}) {
  // Save Equipment
  const handleSaveEquipment = async () => {
    try {
      const equipmentData = {
        ...newEquipment,
        departmentId: selectedDepartment._id,
      };

      // Remove fields that are not part of the Equipment model
      delete equipmentData._id;
      delete equipmentData.createdAt;
      delete equipmentData.updatedAt;
      delete equipmentData.departmentName;

      // Handle optional fields
      if (equipmentData.equipmentCost === "") {
        delete equipmentData.equipmentCost;
      } else {
        equipmentData.equipmentCost = Number(
          equipmentData.equipmentCost
        );
      }

      if (equipmentData.warrantyExpiryDate === "") {
        delete equipmentData.warrantyExpiryDate;
      }

      if (editingEquipmentId !== null) {
        await axios.put(
          `${REACT_APP_API_URL}/api/equipment/updateEquipment/${editingEquipmentId}`,
          equipmentData,
          {
            withCredentials: true
          }
        );
      } else {
        await axios.post(
          `${REACT_APP_API_URL}/api/equipment/addEquipment`,
          equipmentData,
          {
            withCredentials: true
          }
        );
      }

      // Reload Equipment from Database
      const equipmentResponse = await axios.get(
        `${REACT_APP_API_URL}/api/equipment/getEquipments`,
        {
          withCredentials: true
        }
      );

      setEquipment(equipmentResponse.data.equipments);
      resetEquipmentForm();

    } catch (error) {
      console.log(error.response ? error.response.data : error);
    }
  };

  // Delete Equipment
  const handleDeleteEquipment = async (equipmentId) => {
    try {
      await axios.delete(
        `${REACT_APP_API_URL}/api/equipment/deleteEquipment/${equipmentId}`,
        {
          withCredentials: true
        }
      );

      // Reload Equipment from Database
      const equipmentResponse = await axios.get(
        `${REACT_APP_API_URL}/api/equipment/getEquipments`,
        {
          withCredentials: true
        }
      );

      setEquipment(equipmentResponse.data.equipments);

      // Remove deleted Equipment from Favorites
      removeFavorite(equipmentId);

      const updatedFavorites = favorites.filter(
        (item) => String(item.id) !== String(equipmentId)
      );

      setFavorites(updatedFavorites);

    } catch (error) {
      console.log(error.response ? error.response.data : error);
    }
  };

  return {
    handleSaveEquipment,
    handleDeleteEquipment,
  };
}

export default useEquipmentActions;