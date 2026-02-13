import React, { useState } from "react";
import axios from "axios";

function SignIn({ onToggle }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userInfo, setUserInfo] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/signin",
        {
          email,
          password,
        },
      );

      setMessage(`✓ ${response.data.message}`);
      setIsError(false);
      setUserInfo(response.data.user);
      setEmail("");
      setPassword("");
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "An error occurred during signin";
      setMessage(`✗ ${errorMessage}`);
      setIsError(true);
      setUserInfo(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h1>Welcome Back</h1>
      {!userInfo ? (
        <>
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
                placeholder="Enter your password"
              />
            </div>

            <button type="submit" disabled={isLoading}>
              {isLoading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          {message && (
            <div className={`message ${isError ? "error" : "success"}`}>
              {message}
            </div>
          )}

          <div className="toggle-link">
            Don't have an account?{" "}
            <button type="button" onClick={onToggle}>
              Sign Up
            </button>
          </div>
        </>
      ) : (
        <div>
          <div className="message success">{message}</div>
          <div
            style={{ marginTop: "20px", textAlign: "center", color: "#555" }}
          >
            <p>
              <strong>User ID:</strong> {userInfo.id}
            </p>
            <p>
              <strong>Email:</strong> {userInfo.email}
            </p>
            <p>
              <strong>Role:</strong> {userInfo.role.toUpperCase()}
            </p>
          </div>
          <button
            style={{ marginTop: "20px" }}
            onClick={() => {
              setUserInfo(null);
              setMessage("");
            }}
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}

export default SignIn;
