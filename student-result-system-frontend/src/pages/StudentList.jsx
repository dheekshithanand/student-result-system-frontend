import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllStudents, deleteStudent } from "../services/api";
import Navbar from "../components/Navbar";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const loadStudents = () => {
    getAllStudents()
      .then((res) => setStudents(res.data))
      .catch(() => setError("Could not load students"));
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    try {
      await deleteStudent(id);
      loadStudents();
    } catch {
      setError("Failed to delete student");
    }
  };

  return (
    <div style={{ color: "#fff", padding: 20 }}>
      <Navbar />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <p>Manage students</p>
        <button
          onClick={() => navigate("/students/new")}
          style={{ padding: "10px 20px", background: "#4b7be0", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" }}
        >
          + Add Student
        </button>
      </div>
      {error && <p style={{ color: "salmon" }}>{error}</p>}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left", borderBottom: "1px solid #444", padding: "8px 0" }}>Student ID</th>
            <th style={{ textAlign: "left", borderBottom: "1px solid #444" }}>Name</th>
            <th style={{ textAlign: "left", borderBottom: "1px solid #444" }}>Marks</th>
            <th style={{ textAlign: "left", borderBottom: "1px solid #444" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td style={{ padding: "8px 0" }}>{s.studentId}</td>
              <td>{s.name}</td>
              <td>{s.marks}</td>
              <td>
                <button
                  onClick={() => navigate(`/students/edit/${s.id}`)}
                  style={{ marginRight: 8, padding: "6px 12px", background: "#e0a34b", border: "none", borderRadius: 4, cursor: "pointer" }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(s.id)}
                  style={{ padding: "6px 12px", background: "#e04b4b", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}