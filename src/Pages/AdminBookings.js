import { useEffect, useState } from "react";

const BASE_URL = "https://partyhousedatabase.onrender.com";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const res = await fetch(`${BASE_URL}/bookings/all`);
      const data = await res.json();
      setBookings(data);
    } catch (err) {
      alert("Failed to load bookings");
    }
    setLoading(false);
  };

  const updateStatus = async (id) => {
    const confirmUpdate = window.confirm("Mark this booking as CONFIRMED?");
    if (!confirmUpdate) return;

    try {
      const res = await fetch(`${BASE_URL}/bookings/status/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Confirmed" }),
      });

      const result = await res.json();

      if (res.ok) {
        alert("Booking confirmed & email sent!");
        fetchBookings();
      } else {
        alert(result.error);
      }
    } catch (error) {
      alert("Server error");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  if (loading) return <h2>Loading bookings...</h2>;

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Admin Booking Panel</h1>
      <div style={tableContainer}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Event Date</th>
              <th style={thStyle}>Guests</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, idx) => (
              <tr
                key={b.id}
                style={idx % 2 === 0 ? rowStyleEven : rowStyleOdd}
              >
                <td style={tdStyle}>{b.id}</td>
                <td style={tdStyle}>{b.name}</td>
                <td style={tdStyle}>{b.email}</td>
                <td style={tdStyle}>{b.event_date}</td>
                <td style={tdStyle}>{b.guests || "-"}</td>
                <td style={tdStyle}>
                  <span
                    style={{
                      padding: "4px 8px",
                      borderRadius: "6px",
                      color: "#fff",
                      backgroundColor:
                        b.status === "Confirmed" ? "green" : "#f0ad4e",
                      fontWeight: "bold",
                      fontSize: "0.9rem",
                    }}
                  >
                    {b.status || "Pending"}
                  </span>
                </td>
                <td style={tdStyle}>
                  {b.status !== "Confirmed" ? (
                    <button
                      style={btnStyle}
                      onClick={() => updateStatus(b.id)}
                    >
                      Confirm & Send Mail
                    </button>
                  ) : (
                    <span style={{ color: "green", fontWeight: "bold" }}>
                      ✔ Completed
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// --- Styles ---
const containerStyle = {
  padding: "30px",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  backgroundColor: "#f9f9f9",
  minHeight: "100vh",
};

const titleStyle = {
  textAlign: "center",
  marginBottom: "20px",
  color: "#333",
};

const tableContainer = {
  overflowX: "auto",
  backgroundColor: "#fff",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  minWidth: "800px",
};

const thStyle = {
  textAlign: "left",
  padding: "12px 16px",
  borderBottom: "2px solid #ddd",
  backgroundColor: "#f5f5f5",
  position: "sticky",
  top: 0,
  zIndex: 1,
};

const tdStyle = {
  padding: "12px 16px",
  borderBottom: "1px solid #eee",
  verticalAlign: "middle",
};

const rowStyleEven = {
  backgroundColor: "#fff",
};

const rowStyleOdd = {
  backgroundColor: "#f9f9f9",
};

const btnStyle = {
  padding: "6px 12px",
  background: "#007bff",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "0.9rem",
  transition: "0.3s",
};

