import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Footer from "../components/Footer/Footer";
import PMList from "../components/PMList/PMList";

import { getPMSchedules } from "../Utils/pmUtils";

import "./PM.css";

function PMSchedules() {
  const navigate = useNavigate();

  const [pmSchedules, setPMSchedules] = useState([]);

  // Load all PM schedules from Backend
  useEffect(() => {
    const loadPMSchedules = async () => {
      try {
        const savedSchedules = await getPMSchedules();

        setPMSchedules(savedSchedules);
      } catch (error) {
        console.log(
          error.response ? error.response.data : error
        );

        setPMSchedules([]);
      }
    };

    loadPMSchedules();
  }, []);

  // Display-only schedule status
  const getScheduleStatus = () => {
    return "Upcoming";
  };

  // Open the PM record page
  const handleViewRecords = (schedule) => {
    navigate(`/pm-details/${schedule.equipmentId}`);
  };

  // Open the maintenance history page
  const handleViewDetails = (schedule) => {
    navigate(`/pm-history/${schedule.equipmentId}`);
  };

  return (
    <div className="pm-page">
      <main className="pm-content">
        <button
          type="button"
          className="pm-back-button"
          onClick={() => navigate("/pm")}
        >
          ← Back to PM
        </button>

        <h2>All Preventive Maintenance Schedules</h2>

        <PMList
          schedules={pmSchedules}
          getScheduleStatus={getScheduleStatus}
          handleViewRecords={handleViewRecords}
          handleViewDetails={handleViewDetails}
        />
      </main>

      <Footer />
    </div>
  );
}

export default PMSchedules;