import axios from "axios";

// Backend URL
const REACT_APP_API_URL = "https://bme-managment-system.onrender.com";

// Format CM data for frontend
function formatCMFault(fault) {
  return {
    ...fault,
    id: fault._id,
    equipmentName: fault.equipment?.equipmentName || "",
    equipmentCode: fault.equipment?.equipmentCode || "",
    department: fault.equipment?.departmentId?.name || ""
  };
}

// Get all CM faults
export async function getCMFaults() {
  const response = await axios.get(
    `${REACT_APP_API_URL}/api/cm/getCMs`,
    {
      withCredentials: true
    }
  );

  return response.data.cms.map(formatCMFault);
}

// Add new CM fault
export async function addCMFault(newFault) {
  const response = await axios.post(
    `${REACT_APP_API_URL}/api/cm/createCM`,
    {
      equipmentId: newFault.equipmentId,
      faultDescription: newFault.faultDescription,
      reportedDate: newFault.reportedDate,
      reportedBy: newFault.reportedBy,
      assignedEngineer: newFault.assignedEngineer
    },
    {
      withCredentials: true
    }
  );

  return response.data.cm;
}

// Update CM fault
export async function updateCMFault(faultId, updatedData) {
  const response = await axios.put(
    `${REACT_APP_API_URL}/api/cm/updateCM/${faultId}`,
    updatedData,
    {
      withCredentials: true
    }
  );

  return formatCMFault(response.data.cm);
}