
import "./CMRecordCard.css";

function CMRecordCard({ fault }) {
  const report = fault.report;

  return (
    <article className="cm-page-record-card">

      {/* Equipment Information */}
      <div className="cm-page-equipment-info">
        <div className="cm-page-equipment-heading">
          <span className="cm-page-section-label">
            EQUIPMENT INFORMATION
          </span>

          <h3>{fault.equipmentName}</h3>
        </div>

        <div className="cm-page-equipment-details">
          <div>
            <span>Equipment Code</span>
            <strong>{fault.equipmentCode}</strong>
          </div>

          <div>
            <span>Department</span>
            <strong>{fault.department}</strong>
          </div>
        </div>
      </div>

      {/* Record Date */}
      <div className="cm-page-record-date">
        <span>
          {report ? "REPAIR COMPLETION DATE" : "REPORTED DATE"}
        </span>
        <strong>
          {report ? report.completionDate : fault.reportedDate}
        </strong>
      </div>

      {/* Record Summary */}
      <div className="cm-page-record-summary">
        <div className="cm-page-summary-item">
          <span>Reported Date</span>
          <strong>{fault.reportedDate}</strong>
        </div>

        <div className="cm-page-summary-item">
          <span>{report ? "Overall Result" : "Status"}</span>
          <strong
            className={
              report
                ? report.overallResult === "Successful"
                  ? "cm-page-result-good"
                  : "cm-page-result-follow"
                : ""
            }
          >
            {report ? report.overallResult : fault.status}
          </strong>
        </div>
      </div>

      {/* Fault Information */}
      <div className="cm-page-report-body">
        <div className="cm-page-record-group">
          <h4>Fault Information</h4>

          <div className="cm-page-record-grid">
            <div className="cm-page-record-item full-width">
              <span>Fault Description</span>
              <strong>{fault.faultDescription}</strong>
            </div>

            <div className="cm-page-record-item">
              <span>Reported By</span>
              <strong>{fault.reportedBy}</strong>
            </div>

            <div className="cm-page-record-item">
              <span>Assigned Engineer</span>
              <strong>{fault.assignedEngineer}</strong>
            </div>
          </div>
        </div>

        {report && (
          <>
            {/* Repair Information */}
            <div className="cm-page-record-group">
              <h4>Repair Information</h4>

              <div className="cm-page-record-grid">
                <div className="cm-page-record-item">
                  <span>Performed By</span>
                  <strong>{report.performedBy}</strong>
                </div>

                <div className="cm-page-record-item">
                  <span>Equipment Received By</span>
                  <strong>
                    {report.equipmentReceivedBy || "Not specified"}
                  </strong>
                </div>
              </div>
            </div>

            {/* Inspection and Corrective Actions */}
            <div className="cm-page-record-group">
              <h4>Inspection & Corrective Actions</h4>

              <div className="cm-page-record-grid">
                <div className="cm-page-record-item full-width">
                  <span>Inspection and Diagnosis</span>
                  <strong>{report.inspectionDiagnosis}</strong>
                </div>

                <div className="cm-page-record-item full-width">
                  <span>Corrective Actions</span>
                  <strong>{report.correctiveActions}</strong>
                </div>
              </div>
            </div>

            {/* Spare Parts */}
            <div className="cm-page-record-group">
              <h4>Replaced Spare Parts</h4>

              {!report.spareParts || report.spareParts.length === 0 ? (
                <div className="cm-page-empty-parts">
                  No spare parts replaced.
                </div>
              ) : (
                <div className="cm-page-parts-list">
                  {report.spareParts.map((part, index) => (
                    <div className="cm-page-part-card" key={index}>
                      <div className="cm-page-record-grid">
                        <div className="cm-page-record-item">
                          <span>Part Name</span>
                          <strong>{part.partName}</strong>
                        </div>

                        <div className="cm-page-record-item">
                          <span>Part Number</span>
                          <strong>{part.partNumber || "Not specified"}</strong>
                        </div>

                        <div className="cm-page-record-item">
                          <span>Quantity</span>
                          <strong>{part.quantity}</strong>
                        </div>

                        <div className="cm-page-record-item">
                          <span>Unit Cost</span>
                          <strong>{part.unitCost}</strong>
                        </div>

                        <div className="cm-page-record-item full-width">
                          <span>Total Cost</span>
                          <strong>{part.totalCost}</strong>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="cm-page-total-cost">
                <span>Total Spare Parts Cost</span>
                <strong>{report.totalPartsCost}</strong>
              </div>
            </div>

            {/* Recommendations and Notes */}
            <div className="cm-page-record-group">
              <h4>Recommendations & Additional Notes</h4>

              <div className="cm-page-record-grid">
                <div className="cm-page-record-item full-width">
                  <span>Recommendations</span>
                  <strong>{report.recommendations || "None"}</strong>
                </div>

                <div className="cm-page-record-item full-width">
                  <span>Additional Notes</span>
                  <strong>{report.additionalNotes || "None"}</strong>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </article>
  );
}

export default CMRecordCard;