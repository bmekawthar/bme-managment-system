import axios from "axios";

// Backend URL
const REACT_APP_API_URL = "http://localhost:3000";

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