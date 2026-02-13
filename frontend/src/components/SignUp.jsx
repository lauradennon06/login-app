import React, { useState } from "react";
import axios from "axios";

function SignUp({ onToggle }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          email,
          password,
          role,
        },
      );

      setMessage(`✓ ${response.data.message}`);
      setIsError(false);
      setEmail("");
      setPassword("");
      setRole("customer");

      // Redirect to signin after 2 seconds
      setTimeout(() => {
        onToggle();
      }, 2000);
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "An error occurred during signup";
      setMessage(`✗ ${errorMessage}`);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h1>Create Account</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
            placeholder="your@email.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
            placeholder="Enter a secure password"
          />
        </div>

        <div className="form-group">
          <label>Account Type:</label>
          <div className="role-group">
            <div className="role-option">
              <input
                type="radio"
                id="customer"
                name="role"
                value="customer"
                checked={role === "customer"}
                onChange={(e) => setRole(e.target.value)}
                disabled={isLoading}
              />
              <label htmlFor="customer">Customer</label>
            </div>
            <div className="role-option">
              <input
                type="radio"
                id="admin"
                name="role"
                value="admin"
                checked={role === "admin"}
                onChange={(e) => setRole(e.target.value)}
                disabled={isLoading}
              />
              <label htmlFor="admin">Admin</label>
            </div>
          </div>
        </div>

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Creating Account..." : "Sign Up"}
        </button>
      </form>

      {message && (
        <div className={`message ${isError ? "error" : "success"}`}>
          {message}
        </div>
      )}

      <div className="toggle-link">
        Already have an account?{" "}
        <button type="button" onClick={onToggle}>
          Sign In
        </button>
      </div>
    </div>
  );
}

export default SignUp;
