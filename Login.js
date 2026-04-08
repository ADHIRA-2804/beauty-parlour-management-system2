import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = () => {
    // Simple authentication - in production, use proper authentication
    if (credentials.username === "admin" && credentials.password === "admin123") {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/admin");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "50px auto" }}>
      <h1>Admin Login 🔐</h1>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Username"
          value={credentials.username}
          onChange={(e) => setCredentials({...credentials, username: e.target.value})}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
      </div>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="password"
          placeholder="Password"
          value={credentials.password}
          onChange={(e) => setCredentials({...credentials, password: e.target.value})}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
      </div>
      <button
        onClick={handleLogin}
        style={{ width: "100%", padding: "10px", backgroundColor: "#007bff", color: "white", border: "none", cursor: "pointer" }}
      >
        Login
      </button>
      <p style={{ marginTop: "10px", fontSize: "12px", color: "#666" }}>
        Default credentials: admin / admin123
      </p>
    </div>
  );
}

export default Login;