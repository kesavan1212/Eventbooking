import "./Bookings.css";
import React, { useState } from "react";

export default function Bookings() {
  // Load bookings from localStorage
  const [booked, setBooked] = useState(
    JSON.parse(localStorage.getItem("booked")) || []
  );

  // Delete a booking
  const handleDelete = (id) => {
    const updated = booked.filter((e) => e.id !== id);
    setBooked(updated);
    localStorage.setItem("booked", JSON.stringify(updated));
  };

  return (
    <div className="page">
      <h2>Your Bookings</h2>
      {booked.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        booked.map((e) => (
          <div key={e.id} className="booked-card">
            <h3>{e.title}</h3>
            <p>{e.date}</p>
            <button onClick={() => handleDelete(e.id)}>Cancel</button>
          </div>
        ))
      )}
    </div>
  );
}
