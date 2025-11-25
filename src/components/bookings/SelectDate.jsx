import React from "react";

export default function SelectDate({ value, onChange }) {
  return (
    <div className="mb-3">
      <label className="form-label">Date</label>
      <input
        type="date"
        className="form-control"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
      />
    </div>
  );
}
