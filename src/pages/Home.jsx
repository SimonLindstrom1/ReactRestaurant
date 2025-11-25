import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <Header />

      <div className="container d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "60vh" }}>
  <h1 className="display-4 mb-3 text-center">Welcome to Our Restaurant</h1>
  <p className="lead mb-4 text-center">Browse our menu, book a table, and enjoy a delicious meal!</p>

  <Link
    to="/booking"
    className="btn btn-primary btn-lg"
  >
    Book
  </Link>
</div>


    </>
  );
}

