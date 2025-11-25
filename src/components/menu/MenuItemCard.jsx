import React from "react";

export default function MenuItemCard({ item }) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{item.name}</h5>
        <p className="card-text">{item.description}</p>
        <p className="fw-bold">${item.price.toFixed(2)}</p>
        <a href={`/order?itemId=${item.id}`} className="btn btn-primary">
          Order
        </a>
      </div>
    </div>
  );
}
