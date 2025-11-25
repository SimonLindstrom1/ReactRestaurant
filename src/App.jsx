import React from "react";
import AuthProvider from "./contexts/AuthContext";
import BookingProvider from "./contexts/BookingContext";
import AppRoutes from "./routes/AppRoutes";
import Footer from "./components/common/Footer";

export default function App() {
  return (
    <div className="app-container">
      <AuthProvider>
        <BookingProvider>
          <div className="app-content">
            <AppRoutes />
          </div>

          {/* Footer belongs OUTSIDE the Router pages */}
          <Footer />
        </BookingProvider>
      </AuthProvider>
    </div>
  );
}

