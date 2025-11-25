import React from "react";
import { useState } from "react";
import restaurantApi from "../../api/restaurantApi";

export default function BookingForm({ onComplete }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    guests: 1,
    date: "",
    time: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    const result = await restaurantApi.createBooking(form);
    onComplete(result);
  };

  return (
    <form className="card p-4" onSubmit={submit}>
      <h4 className="mb-3">Book a Table</h4>

      <div className="mb-3">
        <label className="form-label">Full Name</label>
        <input
          className="form-control"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          className="form-control"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Number of Guests</label>
        <input
          className="form-control"
          name="guests"
          type="number"
          min="1"
          value={form.guests}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3 d-flex gap-3">
        <div className="flex-fill">
          <label className="form-label">Date</label>
          <input
            className="form-control"
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex-fill">
          <label className="form-label">Time</label>
          <input
            className="form-control"
            name="time"
            type="time"
            value={form.time}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Message (optional)</label>
        <textarea
          className="form-control"
          name="message"
          rows="3"
          value={form.message}
          onChange={handleChange}
        />
      </div>

      <button className="btn btn-primary w-100">Book Table</button>
    </form>
  );
}
