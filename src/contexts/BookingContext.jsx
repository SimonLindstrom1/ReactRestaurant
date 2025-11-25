import React, { createContext, useState } from "react";
import restaurantApi from "../api/restaurantApi";

export const BookingContext = createContext();

export default function BookingProvider({ children }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [selectedTable, setSelectedTable] = useState(null);
  const [customer, setCustomer] = useState({ name: "", email: "", phone: "" });
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const [availableTables, setAvailableTables] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch available tables
  const fetchAvailableTables = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await restaurantApi.getAvailableTables({
        date,
        time,
        guests,
      });

      setAvailableTables(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch available tables.");
      setAvailableTables([]);
    } finally {
      setLoading(false);
    }
  };

  // Create booking
const createBooking = async () => {
  setLoading(true);
  setError(null);

  try {
    const payload = {
      customerName: customer.name,
      customerPhoneNumber: customer.phone,
      bookingDate: date,
      bookingTime: time + ":00",
      numberOfGuests: guests,
      tableId: selectedTable?.id ?? selectedTable,
    };

    const result = await restaurantApi.createBooking(payload);

    // Save booking result for confirmation page
    setConfirmedBooking({
      ...result,
      email: customer.email
    });

    return result;
  } catch (err) {
    console.error("Failed to create booking", err);
    setError(
      err?.response?.data?.message ||
      err.message ||
      "Failed to create booking"
    );
    throw err;
  } finally {
    setLoading(false);
  }
};


  const clearError = () => setError(null);

 const value = {
  date, setDate,
  time, setTime,
  guests, setGuests,
  selectedTable, setSelectedTable,
  customer, setCustomer,
  availableTables, fetchAvailableTables,
  createBooking,
  loading, error, clearError,
  confirmedBooking
};

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
}
