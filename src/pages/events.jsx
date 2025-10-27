import React, { useState } from "react";
import aiImg from "../assets/ai.jpg";
import startupImg from "../assets/startup.jpg";
import techImg from "../assets/tech.jpg";
import robotImg from "../assets/robot.jpg";

const Events = () => {
  const events = [
    {
      id: 1,
      title: "AI & Future Expo",
      date: "May 9, 2025",
      location: "Hyderabad",
      price: "₹1,499",
      image: aiImg,
    },
    {
      id: 2,
      title: "Startup Meetup 2025",
      date: "April 2, 2025",
      location: "Chennai",
      price: "₹999",
      image: startupImg,
    },
    {
      id: 3,
      title: "Tech Conference 2025",
      date: "March 15, 2025",
      location: "Bangalore",
      price: "₹1,299",
      image: techImg,
    },
   /* {
      id: 4,
      title: "Robotics & Automation Expo",
      date: "June 10, 2025",
      location: "Coimbatore",
      price: "₹1,799",
      image: robotImg,
    },*/
  ];

  const [booked, setBooked] = useState(
    JSON.parse(localStorage.getItem("booked")) || []
  );
  const [popup, setPopup] = useState(null);

  const handleBook = (event) => {
    const alreadyBooked = booked.some((e) => e.id === event.id);
    if (alreadyBooked) return;

    const updated = [...booked, event];
    setBooked(updated);
    localStorage.setItem("booked", JSON.stringify(updated));

    setPopup(event);
    setTimeout(() => setPopup(null), 2000);
  };

  return (
    <div className="page events-page">
      <h2>Upcoming Events</h2>
      <p className="events-subtext">
        Discover exciting events happening this year — book your favorite one easily!
      </p>

      <div className="events-grid">
        {events.map((event) => (
          <div key={event.id} className="event-card">
            <img src={event.image} alt={event.title} />
            <h3>{event.title}</h3>
            <p className="muted">{event.date} • {event.location}</p>
            <p className="price">Price: {event.price}</p>
            <button
              className="glow-btn"
              onClick={() => handleBook(event)}
              disabled={booked.some((e) => e.id === event.id)}
            >
              {booked.some((e) => e.id === event.id) ? "Booked ✔" : "Book Now"}
            </button>
          </div>
        ))}
      </div>

      {/* ✅ Popup Modal */}
      {popup && (
        <div className="popup">
          <div className="popup-content">
            <h3>🎉 Booking Confirmed!</h3>
            <p>You’ve successfully booked:</p>
            <strong>{popup.title}</strong>
            <p className="price">Ticket Price: {popup.price}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;
