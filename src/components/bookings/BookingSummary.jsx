export default function BookingSummary({ booking }) {
  if (!booking) return null;

  return (
    <div className="alert alert-success mt-4">
      <h4 className="alert-heading">Booking Successful!</h4>

      <p><strong>Name:</strong> {booking.name}</p>
      <p><strong>Email:</strong> {booking.email}</p>
      <p><strong>Guests:</strong> {booking.guests}</p>
      <p><strong>Date:</strong> {booking.date}</p>
      <p><strong>Time:</strong> {booking.time}</p>

      {booking.message && (
        <p><strong>Message:</strong> {booking.message}</p>
      )}

      {booking.id && (
        <p className="mt-3"><strong>Booking ID:</strong> {booking.id}</p>
      )}
    </div>
  );
}

