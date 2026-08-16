import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getStudentById, createStudent, updateStudent } from "../services/api";
import Navbar from "../components/Navbar";

export default function AddEditStudent() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [studentId, setStudentId] = useState("");
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isEdit) {
      getStudentById(id).then((res) => {
        setStudentId(res.data.studentId);
        setName(res.data.name);
        setMarks(res.data.marks);
      });
    }
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const payload = { studentId, name, marks: Number(marks) };
    try {
      if (isEdit) {
        await updateStudent(id, payload);
      } else {
        await createStudent(payload);
      }
      navigate("/students");
    } catch {
      setError("Failed to save student");
    }
  };

  return (
    <div style={{ color: "#fff", padding: 20 }}>
      <Navbar />
      <h2>{isEdit ? "Edit Student" : "Add Student"}</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: 360 }}>
        <input
          placeholder="Student ID (e.g. S103)"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
          required
        />
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
          required
        />
        <input
          type="number"
          placeholder="Marks"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
          required
        />
        {error && <p style={{ color: "salmon" }}>{error}</p>}
        <button type="submit" style={{ padding: "10px 20px", background: "#4b7be0", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" }}>
          {isEdit ? "Update" : "Create"}
        </button>
      </form>
    </div>
  );
}