import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Footer from "../components/Footer/Footer";
import PMScheduleForm from "../components/PMScheduleForm/PMScheduleForm";
import PMCalendarSection from "../components/PMCalendarSection/PMCalendarSection";
import PMSummary from "../components/PMSummary/PMSummary";

import { getEquipment } from "../Utils/equipmentUtils";

import {
  getPMSchedules,
  addPMSchedule
} from "../Utils/pmUtils";

import {
  formatDate
} from "../Utils/pmDateUtils";

import "./PM.css";

function PM() {
  const navigate = useNavigate();

  const [equipment, setEquipment] = useState([]);
  const [pmSchedules, setPMSchedules] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Load equipment and PM schedules
  useEffect(() => {
    const loadPMData = async () => {
      try {
        const savedEquipment = await getEquipment();
        const savedSchedules = await getPMSchedules();

        const updatedSchedules = savedSchedules.map((schedule) => {
          const equipmentItem = savedEquipment.find(
            (item) =>
              String(item._id) === String(schedule.equipmentId)
          );

          if (equipmentItem) {
            return {
              ...schedule,
              serialNumber: equipmentItem.serialNumber
            };
          }

          return schedule;
        });

        setEquipment(savedEquipment);
        setPMSchedules(updatedSchedules);

      } catch (error) {
        console.log(
          error.response ? error.response.data : error
        );

        setEquipment([]);
        setPMSchedules([]);
      }
    };

    loadPMData();
  }, []);

  // Add a new PM schedule
  const handleAddSchedule = async (event, equipmentId) => {
    const selectedEquipment = equipment.find(
      (item) => String(item._id) === String(equipmentId)
    );

    if (!selectedEquipment) {
      return false;
    }

    const lastPMDate = event.target.elements.lastPMDate.value;
    const pmInterval = event.target.elements.pmInterval.value;
    const assignedEngineer =
      event.target.elements.assignedEngineer.value;

    try {
      const newSchedule = await addPMSchedule({
        equipmentId: selectedEquipment._id,
        lastPMDate,
        pmInterval,
        assignedEngineer
      });

      setPMSchedules((previousSchedules) =>
        previousSchedules.concat({
          ...newSchedule,
          serialNumber: selectedEquipment.serialNumber
        })
      );

      return true;

    } catch (error) {
      console.log(
        error.response ? error.response.data : error
      );

      return false;
    }
  };

  // Display-only schedule status
  const getScheduleStatus = () => {
    return "Upcoming";
  };

  // Open PM records
  const handleViewRecords = (schedule) => {
    navigate(`/pm-details/${schedule.equipmentId}`);
  };

  // Open maintenance history
  const handleViewDetails = (schedule) => {
    navigate(`/pm-history/${schedule.equipmentId}`);
  };

  // Open all PM schedules page
  const handleViewAllSchedules = () => {
    navigate("/pm-schedules");
  };

  // Find schedules for the selected date
  const selectedDateSchedules = pmSchedules.filter(
    (schedule) =>
      formatDate(new Date(schedule.nextPMDate)) ===
      formatDate(selectedDate)
  );

  const handleSelectedDate = (date) => {
    if (date) {
      setSelectedDate(date);
    }
  };

  return (
    <div className="pm-page">
      <main className="pm-content">
        <button
          type="button"
          className="pm-back-button"
          onClick={() => navigate("/")}
        >
          ← Back
        </button>

        <h2>Preventive Maintenance</h2>

        <PMSummary
          upcomingCount={0}
          dueCount={0}
          overdueCount={0}
        />

        <PMScheduleForm
          equipment={equipment}
          handleAddSchedule={handleAddSchedule}
          handleViewAllSchedules={handleViewAllSchedules}
        />

        <PMCalendarSection
          selectedDate={selectedDate}
          handleSelectedDate={handleSelectedDate}
          selectedDateSchedules={selectedDateSchedules}
          getScheduleStatus={getScheduleStatus}
          handleViewRecords={handleViewRecords}
          handleViewDetails={handleViewDetails}
        />
      </main>

      <Footer />
    </div>
  );
}

export default PM;