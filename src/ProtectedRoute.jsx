import { useState, useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import axios from "axios";

const REACT_APP_API_URL = "https://bme-managment-system.onrender.com";

function ProtectedRoute() {
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        await axios.get(
          `${REACT_APP_API_URL}/api/users/me`,
          {
            withCredentials: true
          }
        );

        setIsAuthenticated(true);

      } catch  {
        setIsAuthenticated(false);

      }
    };

    checkAuthentication();
  }, []);

  if (isAuthenticated === null) {
    return <p>Loading...</p>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;