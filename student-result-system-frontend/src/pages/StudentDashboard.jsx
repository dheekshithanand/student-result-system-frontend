import { useEffect, useState } from "react";
import { getAllStudents } from "../services/api";
import Navbar from "../components/Navbar";

export default function StudentDashboard() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getAllStudents()
      .then((res) => setStudents(res.data))
      .catch(() => setError("Could not load students"));
  }, []);

  return (
    <div style={{ color: "#fff", padding: 20 }}>
      <Navbar />
      <p>Published academic results retrieved from the Spring Boot backend:</p>
      {error && <p style={{ color: "salmon" }}>{error}</p>}
      <table style={{ width: "100%", marginTop: 20, borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left", borderBottom: "1px solid #444" }}>Student ID</th>
            <th style={{ textAlign: "left", borderBottom: "1px solid #444" }}>Name</th>
            <th style={{ textAlign: "left", borderBottom: "1px solid #444" }}>Marks</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td style={{ padding: "8px 0" }}>{s.studentId}</td>
              <td>{s.name}</td>
              <td>{s.marks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}