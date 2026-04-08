import React, { useState } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");

  const handleBooking = () => {
    axios.post("http://localhost:5000/book", {
      name,
      service,
      date
    })
    .then(res => alert(res.data))
    .catch(err => console.log(err));
  };

  return (
    <div>
      <h1>Beauty Parlour Booking 💅</h1>

      <input
        type="text"
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter Service (Facial, Haircut...)"
        onChange={(e) => setService(e.target.value)}
      />

      <br /><br />

      <input
        type="date"
        onChange={(e) => setDate(e.target.value)}
      />

      <br /><br />

      <button onClick={handleBooking}>Book Now</button>
    </div>
  );
}

export default App;