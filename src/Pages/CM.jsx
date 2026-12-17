import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Footer from "../components/Footer/Footer";
import NewFaultForm from "../components/NewFaultForm/NewFaultForm";
import CMFormList from "../components/CMFormList/CMFormList";

import useDepartmentData  from "../Hooks/useDepartmentData";

import {
  getCMFaults,
  addCMFault,
  updateCMFault
} from "../Utils/cmUtils";

import "./CM.css";

function CM() {
  const navigate = useNavigate();

  const { equipment, departments } = useDepartmentData();

  const [faults, setFaults] = useState([]);

  const [showFaultForm, setShowFaultForm] = useState(false);

  // Load CM faults from Backend
  useEffect(() => {
    async function loadFaults() {
      try {
        const data = await getCMFaults();
        setFaults(data);
      } catch (error) {
        console.log("Error loading CM faults:", error);
        alert("Failed to load CM faults.");
      }
    }

    loadFaults();
  }, []);

  // CM Summary
  const openFaults = faults.filter(
    (fault) => fault.status === "Open"
  ).length;

  const inProgressFaults = faults.filter(
    (fault) => fault.status === "In Progress"
  ).length;

  const completedFaults = faults.filter(
    (fault) => fault.status === "Completed"
  ).length;

  const activeFaults = faults.filter(
    (fault) =>
      fault.status === "Open" ||
      fault.status === "In Progress"
  );

  // Add new CM fault
  async function handleAddFault(newFault) {
    try {
      await addCMFault(newFault);

      const updatedFaults = await getCMFaults();
      setFaults(updatedFaults);

      return true;
    } catch (error) {
      console.log("Error adding CM fault:", error);
      alert("Failed to add CM fault.");

      return false;
    }
  }

  // Start repair
  async function handleStartRepair(fault) {
    try {
      const updatedFault = await updateCMFault(
        fault.id,
        {
          status: "In Progress"
        }
      );

      setFaults((previousFaults) =>
        previousFaults.map((item) =>
          item.id === fault.id ? updatedFault : item
        )
      );
    } catch (error) {
      console.log("Error starting repair:", error);
      alert("Failed to start repair.");
    }
  }

  // Open repair report
  function handleOpenReport(fault) {
    navigate(`/cm-report/${fault.id}`);
  }

  return (
    <div className="cm-page">
      <main className="cm-content">
        <button
          type="button"
          className="cm-back-button"
          onClick={() => navigate("/")}
        >
          ← Back to Home
        </button>

        <div className="cm-page-header">
          <h1>Corrective Maintenance</h1>
          <p>Medical Equipment Faults and Repair Management</p>
        </div>

        <div className="cm-summary">
          <div className="cm-summary-card">
            <h3>Open Faults</h3>
            <p>{openFaults}</p>
          </div>

          <div className="cm-summary-card">
            <h3>In Progress</h3>
            <p>{inProgressFaults}</p>
          </div>

          <div className="cm-summary-card">
            <h3>Completed</h3>
            <p>{completedFaults}</p>
          </div>
        </div>

        <div className="cm-main-actions">
          <button
            type="button"
            className="cm-primary-button cm-action-button"
            onClick={() => setShowFaultForm(!showFaultForm)}
          >
            <span className="cm-action-icon">+</span>

            <span className="cm-action-text">
              <strong>New Fault</strong>
              <small>Register a new equipment fault</small>
            </span>
          </button>

          <button
            type="button"
            className="cm-secondary-button cm-action-button"
            onClick={() => navigate("/cm-history")}
          >
            <span className="cm-action-icon">▤</span>

            <span className="cm-action-text">
              <strong>CM History</strong>
              <small>View completed repair reports</small>
            </span>
          </button>
        </div>

        {showFaultForm && (
          <NewFaultForm
            equipment={equipment}
            departments={departments}
            onAddFault={handleAddFault}
            onCancel={() => setShowFaultForm(false)}
          />
        )}

        <CMFormList
          activeFaults={activeFaults}
          onStartRepair={handleStartRepair}
          onOpenReport={handleOpenReport}
        />
      </main>

      <Footer />
    </div>
  );
}

export default CM;