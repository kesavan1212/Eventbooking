import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert("Please fill all fields!");
      return;
    }
    alert("Message sent!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="page">
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit} className="contact-form">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
        <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
