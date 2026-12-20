import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./SignupForm.css";

const REACT_APP_API_URL = "https://bme-managment-system.onrender.com";

export default function SignupForm() {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    invitationCode: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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
    setSuccess("");

    if (values.password !== values.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const signupData = {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        phoneNumber: values.phoneNumber,
        password: values.password,
        confirmPassword: values.confirmPassword,
        invitationCode: values.invitationCode
      };

      const response = await axios.post(
        `${REACT_APP_API_URL}/api/users/signup`,
        signupData,
        {
          withCredentials: true
        }
      );

      if (response.data.success) {
        setSuccess("Account created successfully. You can now login.");

        setValues({
          firstName: "",
          lastName: "",
          email: "",
          phoneNumber: "",
          password: "",
          confirmPassword: "",
          invitationCode: ""
        });
      }

    } catch (error) {
      const responseData = error.response?.data;
      const errorMessage = responseData?.error;

      if (Array.isArray(errorMessage)) {
        setError(errorMessage.map((item) => item.msg).join(", "));
      } else if (
        typeof errorMessage === "string" &&
        errorMessage !== "Internal server error"
      ) {
        setError(errorMessage);
      } else {
        setError(responseData?.message || "Registration failed");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Engineer Sign Up</h3>

      <div>
        <label>
          First Name
          <input type="text" name="firstName" value={values.firstName} required onChange={handleChange} />
        </label>
      </div>

      <div>
        <label>
          Last Name
          <input type="text" name="lastName" value={values.lastName} required onChange={handleChange} />
        </label>
      </div>

      <div>
        <label>
          Email
          <input type="email" name="email" value={values.email} required onChange={handleChange} />
        </label>
      </div>

      <div>
        <label>
          Phone Number
          <input type="tel" name="phoneNumber" value={values.phoneNumber} required onChange={handleChange} />
        </label>
      </div>

      <div>
        <label>
          Password
          <input type="password" name="password" value={values.password} required onChange={handleChange} />
        </label>
      </div>

      <div>
        <label>
          Confirm Password
          <input type="password" name="confirmPassword" value={values.confirmPassword} required onChange={handleChange} />
        </label>
      </div>

      <div>
        <label>
          Invitation Code
          <input type="text" name="invitationCode" value={values.invitationCode} required onChange={handleChange} />
        </label>
      </div>

      {error && (
        <p className="signup-error">{error}</p>
      )}

      {success && (
        <div>
          <p className="signup-success">{success}</p>
          <p>
            <Link to="/login">Login here</Link>
          </p>
        </div>
      )}

      <button type="submit" disabled={loading}>
        {loading ? "Creating Account..." : "Sign Up"}
      </button>
    </form>
  );
}