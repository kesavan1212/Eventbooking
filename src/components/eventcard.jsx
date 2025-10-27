import React from "react";

export default function EventCard({ event, onBook }) {
  return (
    <div className="event-card">
      <h3>{event.title}</h3>
      <p>{event.date}</p>
      <p>{event.location}</p>
      <button onClick={() => onBook(event)}>Book Now</button>
    </div>
  );
}
