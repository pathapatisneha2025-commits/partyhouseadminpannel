
import { useEffect, useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";

const BASE_URL = "https://api.ajpartyhouse.in";
const localizer = momentLocalizer(moment);

export default function AdminBookingCalendar() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${BASE_URL}/bookings/all`);

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();

      console.log("Bookings API response:", data);

      // Make sure bookings is ALWAYS an array
      if (Array.isArray(data)) {
        setBookings(data);
      } else if (Array.isArray(data.bookings)) {
        setBookings(data.bookings);
      } else {
        setBookings([]);
      }
    } catch (err) {
      console.error("Failed to load bookings:", err);
      setBookings([]);
      alert("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id) => {
    const confirmUpdate = window.confirm(
      "Mark this booking as CONFIRMED?"
    );

    if (!confirmUpdate) return;

    try {
      const res = await fetch(`${BASE_URL}/bookings/status/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: "Confirmed",
        }),
      });

      const result = await res.json();

      if (res.ok) {
        alert("Booking confirmed & email sent!");
        fetchBookings();
      } else {
        alert(result.error || "Failed to update booking");
      }
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  if (loading) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "40px" }}>
        Loading calendar...
      </h2>
    );
  }

  // Always safe because bookings is guaranteed to be an array
  const events = bookings
    .filter((b) => b && b.event_date)
    .map((b) => ({
      id: b.id,
      title: `${b.name || "Booking"} (${b.status || "Pending"})`,
      start: new Date(b.event_date),
      end: new Date(b.event_date),
    }));

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "20px",
          fontSize: "32px",
        }}
      >
        Booking Calendar
      </h1>

      {bookings.length === 0 && (
        <div
          style={{
            textAlign: "center",
            padding: "20px",
            marginBottom: "20px",
            background: "#f8f9fa",
            borderRadius: "8px",
            color: "#666",
          }}
        >
          No bookings available.
        </div>
      )}

      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{
          height: 600,
          margin: "0 auto",
          maxWidth: "900px",
        }}
        onSelectEvent={(event) => updateStatus(event.id)}
        tooltipAccessor={(event) => {
          const booking = bookings.find(
            (b) => String(b.id) === String(event.id)
          );

          return `Guests: ${booking?.guests || "-"}`;
        }}
      />
    </div>
  );
}
