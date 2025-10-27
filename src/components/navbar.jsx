import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">EventEase</h2>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/events">Events</Link>
        <Link to="/bookings">Bookings</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}
