import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./LoginForm.css";

const REACT_APP_API_URL = "https://bme-managment-system.onrender.com";

export default function LoginForm() {
  const [values, setValues] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    try {
      setLoading(true);

      const response = await axios.post(
        `${REACT_APP_API_URL}/api/users/signin`,
        values,
        {
          withCredentials: true
        }
      );

      if (response.data.success) {
        navigate("/");
      }

    } catch (error) {
      setError(
        error.response?.data?.message || "Invalid email or password"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Login</h3>

      <div>
        <label>
          Email
          <input
            type="email"
            name="email"
            value={values.email}
            required
            onChange={handleChange}
          />
        </label>
      </div>

      <div>
        <label>
          Password
          <input
            type="password"
            name="password"
            value={values.password}
            required
            onChange={handleChange}
          />
        </label>
      </div>

      {error && <p>{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>

      <p className="signup-link">
        Don't have an account? <Link to="/signup">Sign Up</Link>
      </p>
    </form>
  );
}