import axios from "axios";

// Backend URL
const REACT_APP_API_URL = "https://bme-managment-system.onrender.com";

// Get All PM Schedules
export async function getPMSchedules() {
  const response = await axios.get(
    `${REACT_APP_API_URL}/api/pm/schedules`,
    {
      withCredentials: true
    }
  );

  return response.data.data;
}

// Add PM Schedule
export async function addPMSchedule(newSchedule) {
  const response = await axios.post(
    `${REACT_APP_API_URL}/api/pm/schedules`,
    {
      equipmentId: newSchedule.equipmentId,
      lastPMDate: newSchedule.lastPMDate,
      pmInterval: newSchedule.pmInterval,
      assignedEngineer: newSchedule.assignedEngineer
    },
    {
      withCredentials: true
    }
  );

  return response.data.data;
}

// Get PM Records for a Specific Equipment
export async function getPMRecords(equipmentId) {
  const response = await axios.get(
    `${REACT_APP_API_URL}/api/pm/records`,
    {
      params: { equipmentId },
      withCredentials: true
    }
  );

  return response.data.data;
}

// Add PM Record
export async function addPMRecord(newRecord) {
  const response = await axios.post(
    `${REACT_APP_API_URL}/api/pm/records`,
    {
      pmSchedule: newRecord.pmSchedule,
      completionDate: newRecord.completionDate,
      performedBy: newRecord.performedBy,
      workPerformed: newRecord.workPerformed,
      inspectionResults: newRecord.inspectionResults,
      findings: newRecord.findings,
      actionsTaken: newRecord.actionsTaken,
      recommendations: newRecord.recommendations,
      additionalNotes: newRecord.notes,
      overallResult: newRecord.overallResult
    },
    {
      withCredentials: true
    }
  );

  return response.data.data;
}