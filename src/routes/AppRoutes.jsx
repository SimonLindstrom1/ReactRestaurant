import React from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Menu from "../pages/Menu";
import Booking from "../pages/Booking";
import Login from "../pages/Login";
import Register from "../pages/Register";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* fallback route */}
        <Route
          path="*"
          element={
            <div className="p-5 text-center">
              <h1>404 - Page not found</h1>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
