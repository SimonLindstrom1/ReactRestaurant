import React from "react";

export default function ErrorMessage({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="alert alert-danger d-flex justify-content-between align-items-center">
      <div>{message}</div>
      {onClose && (
        <button className="btn btn-sm btn-outline-light" onClick={onClose}>Close</button>
      )}
    </div>
  );
}
