import { useMemo, useState } from "react";
import { FormFeedback } from "../../components/FieldFeedback.jsx";
import { Modal, PageHeader, StatusBadge } from "../../components/Common.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { bookings as exampleBookings } from "../../data/sampleData.js";

const formatINR = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

function toBookingViewModel(booking) {
  const date = booking.bookingDate || booking.date;
  return {
    id: booking._id || booking.id,
    machinery: booking.machineryName || booking.machinery,
    owner: booking.ownerName || booking.owner || "FarmOrbit",
    date: date ? new Date(date).toLocaleDateString() : "—",
    hours: booking.rentalHours || booking.hours,
    amount: booking.totalCost ?? booking.amount,
    status: booking.bookingStatus || booking.status || "Pending",
  };
}

export default function BookingsPage() {
  const { user, submittedBookings } = useAuth();
  const [selected, setSelected] = useState(null);
  const items = useMemo(() => {
    const created = submittedBookings
      .filter((booking) => booking.farmerEmail?.toLowerCase() === user.email.toLowerCase())
      .map(toBookingViewModel);
    const examples = exampleBookings
      .filter((booking) => booking.email?.toLowerCase() === user.email.toLowerCase())
      .map(toBookingViewModel);
    return [...created, ...examples];
  }, [submittedBookings, user.email]);

  return (
    <>
      <PageHeader eyebrow="Rental activity" title="My Bookings" text="Track and manage your machinery reservations" />
      {items.length === 0 ? (
        <FormFeedback kind="success" message="You have no bookings in this session yet." />
      ) : (
        <div className="table-card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Booking ID</th><th>Machinery</th><th>Owner</th><th>Date</th><th>Hours</th><th>Cost</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {items.map((booking) => (
                  <tr key={booking.id}>
                    <td>{String(booking.id).slice(-8)}</td>
                    <td><strong>{booking.machinery}</strong></td>
                    <td>{booking.owner}</td>
                    <td>{booking.date}</td>
                    <td>{booking.hours} hrs</td>
                    <td>{formatINR(booking.amount)}</td>
                    <td><StatusBadge status={booking.status} /></td>
                    <td><button className="table-action" onClick={() => setSelected(booking)} type="button">View</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      <Modal onClose={() => setSelected(null)} open={Boolean(selected)} title={`Booking ${selected?.id || ""}`}>
        {selected && (
          <>
            <p><strong>{selected.machinery}</strong></p>
            <div className="detail-specs">
              <span><small>Date</small><strong>{selected.date}</strong></span>
              <span><small>Duration</small><strong>{selected.hours} hours</strong></span>
              <span><small>Total</small><strong>{formatINR(selected.amount)}</strong></span>
            </div>
            <StatusBadge status={selected.status} />
          </>
        )}
      </Modal>
    </>
  );
}
