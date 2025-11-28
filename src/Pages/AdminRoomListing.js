import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = "https://partyhousedatabase.onrender.com";

export default function AdminRoomsList() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchRooms = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/rooms/all`);
      const data = await res.json();
      setRooms(data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch rooms");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this room?")) return;
    try {
      const res = await fetch(`${BASE_URL}/rooms/delete/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok) {
        alert(data.message);
        fetchRooms();
      } else {
        alert(data.error || "Failed to delete");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  if (loading) return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Loading rooms...</h2>;

  return (
  <div style={{ padding: "40px", fontFamily: "'Segoe UI', sans-serif" }}>
    <h1 style={{ textAlign: "center", marginBottom: "30px", fontSize: "32px" }}>
      Rooms Management
    </h1>

    {/* Add Room Button */}
    <div style={{ textAlign: "right", marginBottom: "20px" }}>
      <button
        onClick={() => navigate("/admin/rooms")}
        style={{
          padding: "12px 25px",
          borderRadius: "10px",
          border: "none",
          background: "#4f46e5",
          color: "#fff",
          fontSize: "16px",
          fontWeight: "600",
          cursor: "pointer",
          boxShadow: "0 4px 10px rgba(0,0,0,0.15)"
        }}
      >
        + Add Room
      </button>
    </div>

    {/* Table Container */}
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        overflow: "hidden",
        background: "#fff",
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)"
      }}
    >
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ background: "#f9fafb" }}>
          <tr>
            <th style={thStyle}>Image</th>
            <th style={thStyle}>Room Name</th>
            <th style={thStyle}>Capacity</th>
            <th style={thStyle}>Price</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {rooms.map((r, index) => (
            <tr
              key={r.id}
              style={{
                background: index % 2 === 0 ? "#fff" : "#f8f8f8",
                transition: "0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#eef2ff")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.background =
                  index % 2 === 0 ? "#fff" : "#f8f8f8")
              }
            >
              {/* Image */}
              <td style={{ ...tdStyle, width: "120px" }}>
                <img
                  src={r.image_url || "https://via.placeholder.com/80"}
                  alt="room"
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "10px",
                    objectFit: "cover",
                    border: "1px solid #ddd",
                  }}
                />
              </td>

              <td style={tdStyle}>{r.name}</td>
              <td style={tdStyle}>{r.capacity}</td>
              <td style={{ ...tdStyle, fontWeight: "bold" }}>₹{r.price}</td>

              <td style={tdStyle}>
                <button
                  onClick={() => navigate(`/admin/edit-room/${r.id}`)}
                  style={{
                    ...actionBtn,
                    background: "#10b981",
                    color: "#fff"
                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(r.id)}
                  style={{
                    ...actionBtn,
                    background: "#ef4444",
                    color: "#fff"
                  }}
                >
                  Delete
                </button>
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
const thStyle = {
  textAlign: "left",
  padding: "15px",
  fontSize: "15px",
  color: "#374151",
  fontWeight: "600",
  borderBottom: "1px solid #e5e7eb"
};

const tdStyle = {
  padding: "15px",
  fontSize: "15px",
  color: "#111827",
  borderBottom: "1px solid #f1f5f9"
};

const actionBtn = {
  padding: "8px 14px",
  borderRadius: "8px",
  border: "none",
  fontSize: "14px",
  marginRight: "10px",
  cursor: "pointer",
  fontWeight: "600",
  transition: "0.2s",
};
