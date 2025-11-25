import React from "react";

export default function SelectGuests({ value, onChange }) {
  return (
    <div className="mb-3">
      <label className="form-label">Guests</label>
      <input
        type="number"
        min="1"
        className="form-control"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        required
      />
    </div>
  );
}
