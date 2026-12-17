import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Footer from "../components/Footer/Footer";
import CMRecordCard from "../components/CMRecordCard/CMRecordCard";
import { getCMFaults } from "../Utils/cmUtils";

import "./CMHistory.css";

function CMHistory() {
  const navigate = useNavigate();

  const [completedFaults, setCompletedFaults] = useState([]);

  // Load completed repair reports from Backend
  useEffect(() => {
    async function loadCompletedFaults() {
      try {
        const faults = await getCMFaults();

        const completed = faults.filter(
          (fault) => fault.status === "Completed" && fault.report !== null
        );

        completed.sort((first, second) => {
          return (
            new Date(second.report.completionDate) -
            new Date(first.report.completionDate)
          );
        });

        setCompletedFaults(completed);
      } catch (error) {
        console.log("Error loading CM history:", error);
        alert("Failed to load repair history.");
      }
    }

    loadCompletedFaults();
  }, []);

  return (
    <div className="cm-page-history">
      <main className="cm-page-history-content">

        {/* Page Header */}
        <div className="cm-page-history-top">
          <button
            type="button"
            className="cm-page-history-back"
            onClick={() => navigate("/cm")}
          >
            ← Back to Corrective Maintenance
          </button>

          <div className="cm-page-history-title">
            <h2>Corrective Maintenance History</h2>
            <p>Completed medical equipment repair reports</p>
          </div>
        </div>

        {/* History Section */}
        <section className="cm-page-history-section">

          <div className="cm-page-history-section-header">
            <div>
              <h3>Repair History Records</h3>
              <p>Review completed corrective maintenance activities</p>
            </div>

            <span className="cm-page-record-count">
              {completedFaults.length} Records
            </span>
          </div>

          {completedFaults.length === 0 ? (
            <div className="cm-page-empty-message">
              No completed repair reports available.
            </div>
          ) : (
            <div className="cm-page-record-list">
              {completedFaults.map((fault) => (
                <CMRecordCard key={fault.id} fault={fault} />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default CMHistory;