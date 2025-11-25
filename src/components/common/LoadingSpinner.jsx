import React from "react";

export default function LoadingSpinner({ text = "Loading..." }) {
  return (
    <div className="d-flex justify-content-center align-items-center py-4">
      <div className="spinner-border" role="status" aria-hidden="true"></div>
      <span className="ms-2">{text}</span>
    </div>
  );
}
