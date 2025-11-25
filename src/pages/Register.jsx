import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import RegisterForm from "../components/auth/RegisterForm";
import React from "react";


export default function Register() {
  return (
    <>
      <Header />

      <div className="container mt-4" style={{ maxWidth: "450px" }}>
        <h1 className="mb-3 text-center">Register</h1>
        <RegisterForm />
      </div>

    </>
  );
}
