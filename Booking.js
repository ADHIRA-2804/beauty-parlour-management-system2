import React, { useState, useEffect } from "react";
import axios from "axios";

function Booking() {
  const [services, setServices] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [booking, setBooking] = useState({
    customerId: "",
    serviceId: "",
    date: "",
    time: ""
  });
  const [newCustomer, setNewCustomer] = useState({
    name: "",
    email: "",
    phone: ""
  });
  const [showNewCustomerForm, setShowNewCustomerForm] = useState(false);

  useEffect(() => {
    // Fetch services
    axios.get("http://localhost:5000/services")
      .then(res => setServices(res.data))
      .catch(err => console.log(err));

    // Fetch existing customers
    axios.get("http://localhost:5000/customers")
      .then(res => setCustomers(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleBooking = () => {
    if (!booking.customerId || !booking.serviceId || !booking.date || !booking.time) {
      alert("Please fill all fields");
      return;
    }

    // Find customer and service details
    const customer = customers.find(c => c.id === booking.customerId);
    const service = services.find(s => s.id === booking.serviceId);

    if (!customer || !service) {
      alert("Invalid customer or service selected");
      return;
    }

    axios.post("http://localhost:5000/book", {
      name: customer.name,
      service: service.name,
      date: `${booking.date} ${booking.time}`
    })
    .then(res => {
      alert("Booking Successful! ✅");
      // Reset form
      setBooking({
        customerId: "",
        serviceId: "",
        date: "",
        time: ""
      });
    })
    .catch(err => {
      console.log(err);
      alert("Booking failed. Please try again.");
    });
  };

  const handleNewCustomer = () => {
    if (!newCustomer.name || !newCustomer.email || !newCustomer.phone) {
      alert("Please fill all customer details");
      return;
    }

    axios.post("http://localhost:5000/add-customer", newCustomer)
    .then(res => {
      alert("Customer added successfully!");
      setNewCustomer({ name: "", email: "", phone: "" });
      setShowNewCustomerForm(false);
      // Refresh customers list
      axios.get("http://localhost:5000/customers")
        .then(res => setCustomers(res.data))
        .catch(err => console.log(err));
    })
    .catch(err => {
      console.log(err);
      alert("Failed to add customer");
    });
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>Book Your Appointment 💅</h1>

      <div style={{ border: "1px solid #ddd", padding: "20px", borderRadius: "8px", marginBottom: "20px" }}>
        <h2>Customer Information</h2>

        <div style={{ marginBottom: "15px" }}>
          <label>Select Existing Customer:</label>
          <select
            value={booking.customerId}
            onChange={(e) => setBooking({...booking, customerId: e.target.value})}
            style={{ width: "100%", padding: "10px", marginTop: "5px" }}
          >
            <option value="">Choose a customer...</option>
            {customers.map(customer => (
              <option key={customer.id} value={customer.id}>
                {customer.name} - {customer.email}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={() => setShowNewCustomerForm(!showNewCustomerForm)}
          style={{ padding: "10px 20px", backgroundColor: "#28a745", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
        >
          {showNewCustomerForm ? "Cancel" : "Add New Customer"}
        </button>

        {showNewCustomerForm && (
          <div style={{ marginTop: "15px", padding: "15px", backgroundColor: "#f8f9fa", borderRadius: "4px" }}>
            <h3>New Customer Details</h3>
            <input
              type="text"
              placeholder="Full Name"
              value={newCustomer.name}
              onChange={(e) => setNewCustomer({...newCustomer, name: e.target.value})}
              style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
            />
            <input
              type="email"
              placeholder="Email"
              value={newCustomer.email}
              onChange={(e) => setNewCustomer({...newCustomer, email: e.target.value})}
              style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={newCustomer.phone}
              onChange={(e) => setNewCustomer({...newCustomer, phone: e.target.value})}
              style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
            />
            <button
              onClick={handleNewCustomer}
              style={{ padding: "10px 20px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
            >
              Add Customer
            </button>
          </div>
        )}
      </div>

      <div style={{ border: "1px solid #ddd", padding: "20px", borderRadius: "8px", marginBottom: "20px" }}>
        <h2>Service & Appointment Details</h2>

        <div style={{ marginBottom: "15px" }}>
          <label>Select Service:</label>
          <select
            value={booking.serviceId}
            onChange={(e) => setBooking({...booking, serviceId: e.target.value})}
            style={{ width: "100%", padding: "10px", marginTop: "5px" }}
          >
            <option value="">Choose a service...</option>
            {services.map(service => (
              <option key={service.id} value={service.id}>
                {service.name} - ₹{service.price} ({service.duration} min)
              </option>
            ))}
          </select>
          {booking.serviceId && (
            <div style={{ marginTop: "10px", padding: "10px", backgroundColor: "#f8f9fa", borderRadius: "4px" }}>
              {(() => {
                const selectedService = services.find(s => s.id === booking.serviceId);
                return selectedService ? (
                  <div>
                    <h4>{selectedService.name}</h4>
                    <p>{selectedService.description}</p>
                    <p><strong>Duration:</strong> {selectedService.duration} minutes</p>
                    <p><strong>Category:</strong> {selectedService.category}</p>
                    <p><strong>Price:</strong> ₹{selectedService.price}</p>
                  </div>
                ) : null;
              })()}
            </div>
          )}
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Appointment Date:</label>
          <input
            type="date"
            value={booking.date}
            onChange={(e) => setBooking({...booking, date: e.target.value})}
            min={new Date().toISOString().split('T')[0]}
            style={{ width: "100%", padding: "10px", marginTop: "5px" }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Appointment Time:</label>
          <select
            value={booking.time}
            onChange={(e) => setBooking({...booking, time: e.target.value})}
            style={{ width: "100%", padding: "10px", marginTop: "5px" }}
          >
            <option value="">Choose a time...</option>
            <option value="09:00">9:00 AM</option>
            <option value="10:00">10:00 AM</option>
            <option value="11:00">11:00 AM</option>
            <option value="12:00">12:00 PM</option>
            <option value="13:00">1:00 PM</option>
            <option value="14:00">2:00 PM</option>
            <option value="15:00">3:00 PM</option>
            <option value="16:00">4:00 PM</option>
            <option value="17:00">5:00 PM</option>
            <option value="18:00">6:00 PM</option>
          </select>
        </div>
      </div>

      <button
        onClick={handleBooking}
        style={{
          width: "100%",
          padding: "15px",
          backgroundColor: "#dc3545",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "bold"
        }}
      >
        Book Appointment
      </button>

      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <a href="/" style={{ color: "#007bff", textDecoration: "none", marginRight: "20px" }}>← Back to Home</a>
        <a href="/login" style={{ color: "#007bff", textDecoration: "none" }}>Admin Login</a>
      </div>
    </div>
  );
}

export default Booking;