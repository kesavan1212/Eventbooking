import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ Add this

const Home = () => {
  const navigate = useNavigate(); // ✅ Hook for navigation

  return (
    <div className="page home-page">
      <section className="home-hero">
        <h1>
          Welcome to <span className="highlight">EventEase</span>
        </h1>
        <p>
          Discover and book the best events happening near you. From tech
          conferences to music festivals — we bring the world of events to your fingertips.
        </p>

        {/* ✅ Fixed button navigation */}
        <button className="glow-btn" onClick={() => navigate("/events")}>
          Explore Events
        </button>
      </section>

      <section className="features-section fade-in">
        <h2>Why Choose EventEase?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Easy Booking</h3>
            <p>Book your favorite events with just a few clicks.</p>
          </div>
          <div className="feature-card">
            <h3>Real-Time Updates</h3>
            <p>Stay up to date with live event details and offers.</p>
          </div>
          <div className="feature-card">
            <h3>Exclusive Access</h3>
            <p>Get premium access to top-rated events worldwide.</p>
          </div>
        </div>
      </section>

      <section className="event-highlight fade-in">
        <h2>Trending Events</h2>
         <div className="highlight-grid">
          
          <div className="highlight-card">
            <img src="https://images.unsplash.com/photo-1521334884684-d80222895322" alt="Event" />
            <h4>Music Fest - Chennai</h4>
          </div>
          <div className="highlight-card">
            <img src="https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2" alt="Event" />
            <h4>Startup Summit-Hyderabad</h4>
          </div>
        </div>
      </section>
    </div>

 

  );
};

export default Home;
