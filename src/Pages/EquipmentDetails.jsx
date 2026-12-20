import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

import EquipmentInfo from "../components/EquipmentDetails/EquipmentInfo";
import CMRecordCard from "../components/CMRecordCard/CMRecordCard";
import PMRecordCard from "../components/PMRecordCard/PMRecordCard";

import { getCMFaults } from "../Utils/cmUtils";
import { getPMRecords } from "../Utils/pmUtils";

import "./EquipmentDetails.css";

const REACT_APP_API_URL = "https://bme-managment-system.onrender.com";

function EquipmentDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const initialEquipment =
    location.state && location.state.equipment;

  const initialDepartmentName =
    initialEquipment?.departmentName;

  const searchParams = new URLSearchParams(location.search);

  const equipmentId =
    searchParams.get("id") ||
    (initialEquipment && initialEquipment._id);

  const [equipment, setEquipment] = useState(null);
  const [loading, setLoading] = useState(true);

  const [cmRecords, setCMRecords] = useState([]);
  const [loadingCM, setLoadingCM] = useState(true);

  const [pmRecords, setPMRecords] = useState([]);
  const [loadingPM, setLoadingPM] = useState(true);

  const [openSection, setOpenSection] = useState("general");

  // Load Equipment from Database
  useEffect(() => {
    const loadEquipment = async () => {
      try {
        const equipmentResponse = await axios.get(
          `${REACT_APP_API_URL}/api/equipment/getEquipments`,
          {
            withCredentials: true
          }
        );

        const departmentResponse = await axios.get(
          `${REACT_APP_API_URL}/api/departments/getDepartments`,
          {
            withCredentials: true
          }
        );

        const savedEquipment =
          equipmentResponse.data.equipments;

        const savedDepartments =
          departmentResponse.data.data;

        const currentEquipment = savedEquipment.find(
          (item) => String(item._id) === String(equipmentId)
        );

        if (currentEquipment) {
          const departmentId =
            currentEquipment.departmentId?._id ||
            currentEquipment.departmentId;

          const department = savedDepartments.find(
            (item) =>
              String(item._id) === String(departmentId)
          );

          setEquipment({
            ...currentEquipment,
            departmentName:
              currentEquipment.departmentId?.name ||
              department?.name ||
              initialDepartmentName ||
              "Not provided",
          });
        } else {
          setEquipment(null);
        }

      } catch (error) {
        console.log(
          error.response ? error.response.data : error
        );

        setEquipment(null);

      } finally {
        setLoading(false);
      }
    };

    if (equipmentId) {
      loadEquipment();
    } else {
      setLoading(false);
    }
  }, [equipmentId, initialDepartmentName]);

  // Load PM Records for the Selected Equipment
  useEffect(() => {
    const loadPMRecords = async () => {
      setLoadingPM(true);

      try {
        const savedRecords = await getPMRecords(equipmentId);
        setPMRecords(savedRecords);

      } catch (error) {
        console.log(
          error.response ? error.response.data : error
        );

        setPMRecords([]);

      } finally {
        setLoadingPM(false);
      }
    };

    if (equipmentId) {
      loadPMRecords();
    } else {
      setLoadingPM(false);
    }
  }, [equipmentId]);

  // Load CM Records for the Selected Equipment
  useEffect(() => {
    const loadCMRecords = async () => {
      setLoadingCM(true);

      try {
        const allCMRecords = await getCMFaults();

        const equipmentCMRecords = allCMRecords.filter(
          (record) =>
            String(record.equipment?._id) === String(equipmentId)
        );

        equipmentCMRecords.sort(
          (first, second) =>
            new Date(second.report?.completionDate || second.reportedDate) -
            new Date(first.report?.completionDate || first.reportedDate)
        );

        setCMRecords(equipmentCMRecords);

      } catch (error) {
        console.log(
          error.response ? error.response.data : error
        );

        setCMRecords([]);

      } finally {
        setLoadingCM(false);
      }
    };

    if (equipmentId) {
      loadCMRecords();
    } else {
      setLoadingCM(false);
    }
  }, [equipmentId]);

  // Accordion Sections
  function toggleSection(section) {
    if (openSection === section) {
      setOpenSection("");
    } else {
      setOpenSection(section);
    }
  }

  if (loading) {
    return (
      <main className="equipment-details-page">
        <p>Loading equipment details...</p>
      </main>
    );
  }

  if (!equipment) {
    return (
      <main className="equipment-details-page">
        <button
          className="equipment-details-back-button"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

        <p>Equipment details could not be found.</p>
      </main>
    );
  }

  return (
    <main className="equipment-details-page">
      <button
        className="equipment-details-back-button"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <h1 className="equipment-details-title">
        Equipment Details
      </h1>

      <div className="equipment-accordion">

        {/* General Information */}
        <div className="equipment-accordion-item">
          <button
            className="equipment-accordion-header"
            onClick={() => toggleSection("general")}
          >
            <span>General Information</span>
            <span className="accordion-arrow">
              {openSection === "general" ? "−" : "⌄"}
            </span>
          </button>

          {openSection === "general" && (
            <div className="equipment-accordion-content">
              <EquipmentInfo equipment={equipment} />
            </div>
          )}
        </div>

        {/* PM Details */}
        <div className="equipment-accordion-item">
          <button
            className="equipment-accordion-header"
            onClick={() => toggleSection("pm")}
          >
            <span>PM Details</span>
            <span className="accordion-arrow">
              {openSection === "pm" ? "−" : "⌄"}
            </span>
          </button>

          {openSection === "pm" && (
            <div className="equipment-accordion-content">

              {loadingPM ? (
                <p>Loading PM records...</p>
              ) : pmRecords.length === 0 ? (
                <p>No PM records available for this equipment.</p>
              ) : (
                <div className="equipment-history-container">
                  <h3>Preventive Maintenance History</h3>

                  <div className="pm-record-card-list">
                    {pmRecords.map((record) => (
                      <PMRecordCard
                        key={record._id}
                        record={record}
                      />
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}
        </div>

        {/* CM Details */}
        <div className="equipment-accordion-item">
          <button
            className="equipment-accordion-header"
            onClick={() => toggleSection("cm")}
          >
            <span>CM Details</span>
            <span className="accordion-arrow">
              {openSection === "cm" ? "−" : "⌄"}
            </span>
          </button>

          {openSection === "cm" && (
            <div className="equipment-accordion-content">

              {loadingCM ? (
                <p>Loading CM records...</p>
              ) : cmRecords.length === 0 ? (
                <p>No CM records available for this equipment.</p>
              ) : (
                <div className="equipment-history-container">
                  <h3>Corrective Maintenance History</h3>

                  <div className="cm-page-record-list">
                    {cmRecords.map((record) => (
                      <CMRecordCard
                        key={record.id}
                        fault={record}
                      />
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}
        </div>

      </div>
    </main>
  );
}

export default EquipmentDetails;