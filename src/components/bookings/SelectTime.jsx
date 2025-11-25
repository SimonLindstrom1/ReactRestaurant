import React from "react";

export default function SelectTime({ value, onChange }) {
  return (
    <div className="mb-3">
      <label className="form-label">Time</label>
      <input
        type="time"
        className="form-control"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
      />
    </div>
  );
}
