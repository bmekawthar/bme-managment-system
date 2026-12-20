import axios from "axios";

// Backend URL
const REACT_APP_API_URL = "https://bme-managment-system.onrender.com";

// Get All Departments from Backend
export async function getDepartments() {
  const response = await axios.get(
    `${REACT_APP_API_URL}/api/departments/getDepartments`,
    {
      withCredentials: true
    }
  );

  return response.data.data;
}

// Add Department to Backend
export async function addDepartment(newDepartment) {
  const response = await axios.post(
    `${REACT_APP_API_URL}/api/departments/addDepartment`,
    {
      name: newDepartment.trim()
    },
    {
      withCredentials: true
    }
  );

  return response.data;
}