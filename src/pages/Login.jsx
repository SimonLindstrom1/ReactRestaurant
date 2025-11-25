import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import LoginForm from "../components/auth/LoginForm";
import useAuth from "../hooks/useAuth";
import React from "react";


export default function Login() {
  const { user, isLoggedIn } = useAuth();

  return (
    <>
      <Header />

      <div className="container mt-4" style={{ maxWidth: "450px" }}>
        <h1 className="mb-3 text-center">Login</h1>

        {!isLoggedIn ? (
          <LoginForm />
        ) : (
          <div className="alert alert-success text-center">
            You are logged in as <strong>{user.email}</strong>.
          </div>
        )}
      </div>

    </>
  );
}
