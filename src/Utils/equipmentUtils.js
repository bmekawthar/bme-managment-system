import axios from "axios";

// Backend URL
const REACT_APP_API_URL = "https://bme-managment-system.onrender.com";

// Get All Equipment from Backend
export async function getEquipment() {
  const response = await axios.get(
    `${REACT_APP_API_URL}/api/equipment/getEquipments`,
    {
      withCredentials: true
    }
  );

  return response.data.equipments;
}