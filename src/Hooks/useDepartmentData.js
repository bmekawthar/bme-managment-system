import { useState, useEffect } from "react";
import axios from "axios";

import { getDepartments } from "../Utils/departmentUtils";
import { getFavorites } from "../Utils/favoriteUtils";
import { getTransfers } from "../Utils/transferUtils";

const REACT_APP_API_URL = "https://bme-managment-system.onrender.com";

function useDepartmentData() {
  const [departments, setDepartments] = useState([]);
  const [equipment, setEquipment] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [transfers, setTransfers] = useState([]);

  useEffect(() => {
    const loadData = async () => {

      // Load Departments from Backend
      try {
        const savedDepartments = await getDepartments();
        setDepartments(savedDepartments);
      } catch (error) {
        console.log(error);
      }

      // Load Equipment from Backend
      try {
        const equipmentResponse = await axios.get(
          `${REACT_APP_API_URL}/api/equipment/getEquipments`,
          {
            withCredentials: true
          }
        );

        setEquipment(equipmentResponse.data.equipments);
      } catch (error) {
        console.log(error);
      }
    };

    loadData();

    // Load Frontend-only Data
    const savedFavorites = getFavorites();
    const savedTransfers = getTransfers();

    setFavorites(savedFavorites);
    setTransfers(savedTransfers);

  }, []);

  return {
    departments,
    setDepartments,
    equipment,
    setEquipment,
    favorites,
    setFavorites,
    transfers,
    setTransfers
  };
}

export default useDepartmentData;