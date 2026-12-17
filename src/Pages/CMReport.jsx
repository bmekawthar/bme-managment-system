import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import { getCMFaults } from "../Utils/cmUtils";
import CMRepairForm from "../components/CMRepairForm/CMRepairForm";
import Footer from "../components/Footer/Footer";

import "./CMReport.css";

function CMReport() {
  const { faultId } = useParams();
  const navigate = useNavigate();

  const [selectedFault, setSelectedFault] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load selected fault from Backend
  useEffect(() => {
    async function loadFault() {
      try {
        const faults = await getCMFaults();

        const fault = faults.find(
          (item) => String(item.id) === String(faultId)
        );

        setSelectedFault(fault || null);
      } catch (error) {
        console.log("Error loading CM fault:", error);
        alert("Failed to load repair report.");
      } finally {
        setLoading(false);
      }
    }

    loadFault();
  }, [faultId]);

  if (loading) {
    return (
      <>
        <main className="cm-report-page">
          <button
            className="cm-report-back-button"
            onClick={() => navigate("/cm")}
          >
            ← Back to CM
          </button>

          <div className="cm-report-header">
            <h1>Repair Report</h1>
            <p>Corrective Maintenance Report</p>
          </div>

          <h2>Loading fault details...</h2>
        </main>

        <Footer />
      </>
    );
  }

  if (!selectedFault) {
    return (
      <>
        <main className="cm-report-page">
          <button
            className="cm-report-back-button"
            onClick={() => navigate("/cm")}
          >
            ← Back to CM
          </button>

          <div className="cm-report-header">
            <h1>Repair Report</h1>
            <p>Corrective Maintenance Report</p>
          </div>

          <h2>Fault not found.</h2>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <main className="cm-report-page">

        <button
          className="cm-report-back-button"
          onClick={() => navigate("/cm")}
        >
          ← Back to CM
        </button>

        <div className="cm-report-header">
          <h1>Repair Report</h1>
          <p>Complete the repair details below</p>
        </div>

        <div className="cm-report-equipment-card">
          <h2>{selectedFault.equipmentName}</h2>

          <div className="cm-report-equipment-details">
            <p>
              <strong>Equipment Code:</strong>{" "}
              {selectedFault.equipmentCode}
            </p>

            <p>
              <strong>Department:</strong>{" "}
              {selectedFault.department}
            </p>

            <p>
              <strong>Reported Date:</strong>{" "}
              {selectedFault.reportedDate}
            </p>
          </div>
        </div>

        <CMRepairForm selectedFault={selectedFault} />

      </main>

      <Footer />
    </>
  );
}

export default CMReport;