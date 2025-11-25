import React, { useState } from "react";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import SelectDate from "../components/bookings/SelectDate";
import SelectTime from "../components/bookings/SelectTime";
import SelectGuests from "../components/bookings/SelectGuests";
import SelectTable from "../components/bookings/SelectTable";
import BookingReview from "../components/bookings/BookingReview";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorMessage from "../components/common/ErrorMessage";
import useBooking from "../hooks/useBooking";

export default function BookingPage() {
  const {
    date, setDate,
    time, setTime,
    guests, setGuests,
    selectedTable, setSelectedTable,
    customer, setCustomer,
    availableTables, fetchAvailableTables,
    createBooking,
    loading, error, clearError,
    confirmedBooking
  } = useBooking();

  const [step, setStep] = useState(1);

  const goToAvailability = async () => {
    clearError();
    await fetchAvailableTables();
    setStep(2);
  };

  const goToDetails = () => setStep(3);

  const submitBooking = async () => {
    clearError();
    try {
      await createBooking(); // confirmedBooking comes from context
      setStep(4);
    } catch (err) {}
  };

  return (
    <>
      <Header />
      <div className="container mt-4" style={{ minHeight: "60vh" }}>
        <h1 className="mb-4">Book a Table</h1>

        <ErrorMessage message={error} onClose={clearError} />

        {/* Step 1 */}
        {step === 1 && (
          <div className="card p-4">
            <SelectDate value={date} onChange={setDate} />
            <SelectTime value={time} onChange={setTime} />
            <SelectGuests value={guests} onChange={setGuests} />

            <div className="d-flex gap-2 mt-3">
              <button
                className="btn btn-primary"
                onClick={goToAvailability}
                disabled={loading || !date || !time}
              >
                {loading ? "Checking availability..." : "Check availability"}
              </button>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <>
            {loading ? (
              <LoadingSpinner text="Loading available tables..." />
            ) : (
              <div className="card p-4">
                <SelectTable
                  tables={availableTables}
                  selectedId={selectedTable?.id ?? selectedTable}
                  onSelect={(t) => setSelectedTable(t)}
                />
                <div className="d-flex gap-2 mt-3">
                  <button className="btn btn-secondary" onClick={() => setStep(1)}>
                    Back
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={goToDetails}
                    disabled={!selectedTable}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="card p-4">
            <h5>Customer details</h5>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                className="form-control"
                value={customer.name}
                onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                className="form-control"
                type="email"
                value={customer.email}
                onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Phone</label>
              <input
                className="form-control"
                value={customer.phone}
                onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
              />
            </div>

            <BookingReview
              booking={{
                name: customer.name,
                email: customer.email,
                phone: customer.phone,
                date,
                time,
                guests,
                tableNumber:
                  selectedTable?.number ??
                  selectedTable?.id ??
                  selectedTable,
              }}
            />

            <div className="d-flex gap-2 mt-3">
              <button className="btn btn-secondary" onClick={() => setStep(2)}>
                Back
              </button>
              <button
                className="btn btn-success"
                onClick={submitBooking}
                disabled={loading}
              >
                {loading ? "Booking..." : "Confirm booking"}
              </button>
            </div>
          </div>
        )}

        {/* Step 4 - Confirmation */}
        {step === 4 && confirmedBooking && (
          <div className="card p-4">
            <h4>Booking confirmed</h4>

            

            <p>
              We have sent a confirmation to{" "}
              <strong>{confirmedBooking.email}</strong>
            </p>
          </div>
        )}
      </div>
    </>
  );
}
