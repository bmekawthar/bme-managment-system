import { useState } from "react";
import axios from "axios";
import "./InviteEngineer.css";

const REACT_APP_API_URL = "https://bme-managment-system.onrender.com";

export default function InviteEngineer() {
  const [invitationCode, setInvitationCode] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Generate Invitation Code
  const handleGenerateCode = async () => {
    setError("");
    setInvitationCode("");

    try {
      setLoading(true);

      const response = await axios.post(
        `${REACT_APP_API_URL}/api/invitations/createInvitation`,
        {},
        {
          withCredentials: true
        }
      );

      if (response.data.success) {
        setInvitationCode(response.data.data.code);
        setExpiresAt(response.data.data.expiresAt);
      }

    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to generate invitation code"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="invite-page">
      <div className="invite-card">

        <h2>Invite Engineer</h2>

        <p className="invite-description">
          Generate an invitation code to allow a new engineer
          to create an account in the BME Management System.
        </p>

        <button
          className="generate-button"
          onClick={handleGenerateCode}
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate Invitation Code"}
        </button>

        {invitationCode && (
          <div className="invitation-result">
            <h3>Invitation Code</h3>

            <p className="invitation-code">
              {invitationCode}
            </p>

            <p className="invitation-expiry">
              Expires At: {new Date(expiresAt).toLocaleString()}
            </p>
          </div>
        )}

        {error && (
          <p className="invitation-error">{error}</p>
        )}

      </div>
    </div>
  );
}