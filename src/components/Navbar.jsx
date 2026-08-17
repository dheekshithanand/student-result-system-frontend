import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Navbar() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 0", flexWrap: "wrap", gap: 10 }}>
      <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
        <h1 style={{ margin: 0 }}>Student Dashboard</h1>
        <Link to="/dashboard" style={{ color: "#8ab4f8" }}>Dashboard</Link>
        <Link to="/students" style={{ color: "#8ab4f8" }}>Manage Students</Link>
        <Link to="/subjects" style={{ color: "#8ab4f8" }}>Manage Subjects</Link>
        <Link to="/marks" style={{ color: "#8ab4f8" }}>Manage Marks</Link>
        <Link to="/results" style={{ color: "#8ab4f8" }}>View Results</Link>
      </div>
      {user && (
        <button onClick={handleLogout} style={{ background: "#e04b4b", color: "#fff", padding: "8px 16px", border: "none", borderRadius: 4, cursor: "pointer" }}>
          Logout
        </button>
      )}
    </div>
  );
}