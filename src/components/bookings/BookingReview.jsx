import React from "react";
import formatPrice from "../../utils/formatPrice"; // optional if deposit or price exists

export default function BookingReview({ booking }) {
  if (!booking) return null;

  return (
    <div className="card p-3">
      <h5 className="mb-3">Review your booking</h5>

      <p><strong>Name:</strong> {booking.name}</p>
      <p><strong>Email:</strong> {booking.email}</p>
      <p><strong>Phone:</strong> {booking.phone}</p>
      <p><strong>Date:</strong> {booking.date}</p>
      <p><strong>Time:</strong> {booking.time}</p>
      <p><strong>Guests:</strong> {booking.guests}</p>
      <p><strong>Table:</strong> {booking.tableNumber ?? booking.tableId}</p>

      {booking.notes && (
        <p><strong>Notes:</strong> {booking.notes}</p>
      )}
    </div>
  );
}
