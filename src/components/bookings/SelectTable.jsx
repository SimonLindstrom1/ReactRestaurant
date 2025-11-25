import React from "react";

export default function SelectTable({ tables = [], selectedId, onSelect }) {
  if (!tables.length) {
    return <p>No tables available for the chosen time.</p>;
  }

  return (
    <div className="mb-3">
      <label className="form-label">Available Tables</label>
      <div className="list-group">
        {tables.map((t) => (
          <button
            type="button"
            key={t.id}
            className={`list-group-item list-group-item-action ${selectedId === t.id ? "active" : ""}`}
            onClick={() => onSelect(t)}
          >
            Table {t.number ?? t.id} — Seats: {t.seats ?? t.capacity}
            {t.notes ? <div className="small text-muted">{t.notes}</div> : null}
          </button>
        ))}
      </div>
    </div>
  );
}
