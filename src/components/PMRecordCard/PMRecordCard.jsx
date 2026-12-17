import "./PMRecordCard.css";

function PMRecordCard({ record }) {
  return (
    <article className="pm-page-record-card">

      <div className="pm-page-record-date">
        <span>PM COMPLETION DATE</span>
        <strong>{record.completionDate}</strong>
      </div>

      <div className="pm-page-record-summary">
        <div className="pm-page-summary-item">
          <span>Overall Result</span>
          <strong
            className={
              record.overallResult === "Satisfactory"
                ? "pm-page-result-good"
                : "pm-page-result-follow"
            }
          >
            {record.overallResult}
          </strong>
        </div>

        <div className="pm-page-summary-item">
          <span>Performed By</span>
          <strong>{record.performedBy}</strong>
        </div>
      </div>

      <div className="pm-page-report-body">

        <div className="pm-page-record-group">
          <h4>Maintenance Information</h4>

          <div className="pm-page-record-grid">
            <div className="pm-page-record-item full-width">
              <span>Work Performed</span>
              <strong>{record.workPerformed}</strong>
            </div>
          </div>
        </div>

        <div className="pm-page-record-group">
          <h4>Inspection & Results</h4>

          <div className="pm-page-record-grid">
            <div className="pm-page-record-item full-width">
              <span>Inspection Results</span>
              <strong>{record.inspectionResults}</strong>
            </div>

            <div className="pm-page-record-item full-width">
              <span>Findings</span>
              <strong>{record.findings || "None"}</strong>
            </div>
          </div>
        </div>

        <div className="pm-page-record-group">
          <h4>Actions & Recommendations</h4>

          <div className="pm-page-record-grid">
            <div className="pm-page-record-item">
              <span>Actions Taken</span>
              <strong>{record.actionsTaken || "None"}</strong>
            </div>

            <div className="pm-page-record-item">
              <span>Recommendations</span>
              <strong>{record.recommendations || "None"}</strong>
            </div>

            <div className="pm-page-record-item full-width">
              <span>Additional Notes</span>
              <strong>{record.additionalNotes || "None"}</strong>
            </div>
          </div>
        </div>

      </div>
    </article>
  );
}

export default PMRecordCard;