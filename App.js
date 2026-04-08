

import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";
import Login from "./Login";
import Admin from "./admin";
import Booking from "./Booking";

function Home() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/services")
      .then(res => setServices(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Beauty Parlour Services 💅</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
        {services.map((s, index) => (
          <div key={index} style={{ border: "1px solid #ddd", padding: "20px", borderRadius: "8px", textAlign: "center", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
            <h3 style={{ marginBottom: "10px", color: "#333" }}>{s.name}</h3>
            <p style={{ color: "#666", fontSize: "14px", marginBottom: "15px", minHeight: "40px" }}>{s.description}</p>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", fontSize: "14px" }}>
              <span><strong>Duration:</strong> {s.duration} min</span>
              <span><strong>Category:</strong> {s.category}</span>
            </div>
            <p style={{ fontSize: "20px", fontWeight: "bold", color: "#dc3545", marginBottom: "15px" }}>₹{s.price}</p>
            <a
              href="/booking"
              style={{
                display: "inline-block",
                padding: "10px 20px",
                backgroundColor: "#28a745",
                color: "white",
                textDecoration: "none",
                borderRadius: "4px",
                fontWeight: "bold",
                transition: "background-color 0.3s"
              }}
            >
              Book Now
            </a>
          </div>
        ))}
      </div>
      <div style={{ marginTop: "20px" }}>
        <a
          href="/booking"
          style={{
            display: "inline-block",
            padding: "12px 24px",
            backgroundColor: "#dc3545",
            color: "white",
            textDecoration: "none",
            borderRadius: "4px",
            fontWeight: "bold",
            marginRight: "15px"
          }}
        >
          Book Appointment 📅
        </a>
        <a href="/login" style={{ color: "#007bff", textDecoration: "none" }}>Admin Login</a>
      </div>
    </div>
  );
}

function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  return isLoggedIn ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={
          <ProtectedRoute>
            <Admin />
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;