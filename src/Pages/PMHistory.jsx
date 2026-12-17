import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Footer from "../components/Footer/Footer";
import PMRecordCard from "../components/PMRecordCard/PMRecordCard";

import {
  getPMRecords,
  getPMSchedules
} from "../Utils/pmUtils";

import "./PMHistory.css";

function PMHistory() {
  const navigate = useNavigate();
  const { equipmentId } = useParams();

  const [records, setRecords] = useState([]);
  const [schedule, setSchedule] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load PM records and schedule from Backend
  useEffect(() => {
    const loadPMHistory = async () => {
      try {
        const savedRecords = await getPMRecords(equipmentId);
        const savedSchedules = await getPMSchedules();

        const selectedSchedule = savedSchedules.find(
          (item) => String(item.equipmentId) === String(equipmentId)
        );

        setRecords(savedRecords);
        setSchedule(selectedSchedule || null);

      } catch (error) {
        console.log(
          error.response ? error.response.data : error
        );

        setRecords([]);
        setSchedule(null);
      } finally {
        setLoading(false);
      }
    };

    loadPMHistory();
  }, [equipmentId]);

  const equipmentInfo = schedule;

  return (
    <div className="pm-page-history">
      <main className="pm-page-history-content">

        <div className="pm-page-history-top">
          <button
            type="button"
            className="pm-page-history-back"
            onClick={() => navigate(-1)}
          >
            ← Back to PM
          </button>

          <div className="pm-page-history-title">
            <h2>Preventive Maintenance History</h2>
            <p>Maintenance records and reports</p>
          </div>
        </div>

        {equipmentInfo && (
          <section className="pm-page-equipment-info">
            <div className="pm-page-equipment-heading">
              <span className="pm-page-section-label">
                EQUIPMENT INFORMATION
              </span>

              <h3>{equipmentInfo.equipmentName}</h3>
            </div>

            <div className="pm-page-equipment-details">
              <div>
                <span>Equipment Code</span>
                <strong>{equipmentInfo.equipmentCode}</strong>
              </div>

              <div>
                <span>Department</span>
                <strong>{equipmentInfo.departmentName}</strong>
              </div>
            </div>
          </section>
        )}

        <section className="pm-page-history-section">

          <div className="pm-page-history-section-header">
            <div>
              <h3>PM History Records</h3>
              <p>Preventive maintenance activities and reports</p>
            </div>

            <span className="pm-page-record-count">
              {records.length} Records
            </span>
          </div>

          {loading ? (
            <div className="pm-page-empty-message">
              Loading...
            </div>
          ) : records.length === 0 ? (
            <div className="pm-page-empty-message">
              No preventive maintenance records for this equipment yet.
            </div>
          ) : (
            <div className="pm-record-card-list">
              {records.map((record) => (
                <PMRecordCard
                  key={record._id}
                  record={record}
                />
              ))}
            </div>
          )}

        </section>

      </main>

      <Footer />
    </div>
  );
}

export default PMHistory;