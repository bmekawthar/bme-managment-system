import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Header.css";

const REACT_APP_API_URL = "https://bme-managment-system.onrender.com";

function Header() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Get Current User
  useEffect(() => {
    const getCurrentUser = async () => {
      try {
        const response = await axios.get(
          `${REACT_APP_API_URL}/api/users/me`,
          {
            withCredentials: true
          }
        );

        if (response.data.success) {
          setUser(response.data.data);
        }

      } catch {
        setUser(null);
      }
    };

    getCurrentUser();
  }, []);

  // Handle Logout
  const handleLogout = async () => {
    try {
      await axios.post(
        `${REACT_APP_API_URL}/api/users/logout`,
        {},
        {
          withCredentials: true
        }
      );

      setUser(null);
      navigate("/login");

    } catch (error) {
      console.log("Logout failed:", error);
    }
  };

  return (
    <header className="header">
      <div className="header-title">
        <h1>BME Equipment Management System</h1>
        <p>Biomedical Engineering Department</p>
      </div>

      <nav className="nav-bar">
        {!user && (
          <Link to="/login" className="home-link">
            Login
          </Link>
        )}

        {user && user.role === "admin" && (
          <Link to="/invite-engineer" className="home-link">
            Invite Engineer
          </Link>
        )}

        <Link to="/" className="home-link">
          Home
        </Link>

        <Link to="/favorites" className="home-link">
          Flagged Equipment
        </Link>

        {user && (
          <Link
            to="/login"
            className="home-link"
            onClick={(e) => {
              e.preventDefault();
              handleLogout();
            }}
          >
            Logout
          </Link>
        )}
      </nav>
    </header>
  );
}

export default Header;