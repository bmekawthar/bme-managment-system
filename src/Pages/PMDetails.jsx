import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Footer from "../components/Footer/Footer";
import PMRecord from "../components/PMRecord/PMRecord";

import {
  getPMSchedules,
  addPMRecord
} from "../Utils/pmUtils";

import "./PM.css";

// Display and save the maintenance record for the selected equipment
function PMDetails() {
  const navigate = useNavigate();
  const { equipmentId } = useParams();

  const [schedule, setSchedule] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load the selected equipment schedule from Backend
  useEffect(() => {
    const loadSchedule = async () => {
      try {
        const savedSchedules = await getPMSchedules();

        const selectedSchedule = savedSchedules.find(
          (item) => String(item.equipmentId) === String(equipmentId)
        );

        setSchedule(selectedSchedule || null);

      } catch (error) {
        console.log(
          error.response ? error.response.data : error
        );

        setSchedule(null);
      } finally {
        setLoading(false);
      }
    };

    loadSchedule();
  }, [equipmentId]);

  // Save the maintenance record in Backend
  const handleSaveRecord = async (event, selectedSchedule) => {
    const newRecord = {
      pmSchedule: selectedSchedule._id,
      completionDate:
        event.target.elements.completionDate.value,
      performedBy:
        event.target.elements.performedBy.value,
      workPerformed:
        event.target.elements.workPerformed.value,
      inspectionResults:
        event.target.elements.inspectionResults.value,
      findings:
        event.target.elements.findings.value,
      actionsTaken:
        event.target.elements.actionsTaken.value,
      recommendations:
        event.target.elements.recommendations.value,
      notes:
        event.target.elements.notes.value,
      overallResult:
        event.target.elements.overallResult.value
    };

    try {
      await addPMRecord(newRecord);

      // Return to the main PM page after saving
      navigate("/pm");

    } catch (error) {
      console.log(
        error.response ? error.response.data : error
      );
    }
  };

  // Return to the main PM page without saving
  const handleCancel = () => {
    navigate("/pm");
  };

  return (
    <div className="pm-page">
      <main className="pm-content">
        <button
          type="button"
          className="pm-back-button"
          onClick={handleCancel}
        >
          ← Back
        </button>

        <h2>Preventive Maintenance Record</h2>

        {loading ? (
          <p>Loading...</p>
        ) : schedule ? (
          <PMRecord
            schedule={schedule}
            handleSaveRecord={handleSaveRecord}
            handleCancel={handleCancel}
          />
        ) : (
          <p>PM schedule not found.</p>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default PMDetails;