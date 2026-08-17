import { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';

export default function ResultDetails() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [result, setResult] = useState(null);
  const [studentMarks, setStudentMarks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchStudents(); }, []);

  const fetchStudents = async () => {
    try { const res = await api.get('/students'); setStudents(res.data); } catch (err) { console.log(err); }
  };

  const handleStudentSelect = async (studentId) => {
    const student = students.find(s => s.id === parseInt(studentId));
    setSelectedStudent(student);
    setResult(null);
    try {
      const marksRes = await api.get(`/marks/student/${studentId}`);
      setStudentMarks(marksRes.data);
    } catch (err) { console.log(err); }
  };

  const handleCalculateResult = async () => {
    if (!selectedStudent) return;
    setLoading(true);
    try {
      const res = await api.post(`/results/calculate/${selectedStudent.id}`);
      setResult(res.data);
    } catch (err) { console.log(err); }
    setLoading(false);
  };

  return (
    <div style={{ color: '#fff', padding: 20 }}>
      <Navbar />
      <h2>Result Details</h2>
      <div style={{ display: 'flex', gap: 15, marginBottom: 30 }}>
        <select onChange={(e) => handleStudentSelect(e.target.value)} style={{ flex: 1, padding: 12, borderRadius: 5 }}>
          <option value="">Select Student</option>
          {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <button onClick={handleCalculateResult} disabled={!selectedStudent || loading} style={{ padding: 12, background: '#4b7be0', color: 'white', border: 'none', borderRadius: 5, cursor: 'pointer' }}>
          {loading ? 'Calculating...' : 'Calculate Result'}
        </button>
      </div>
      {studentMarks.length > 0 && (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 20 }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', borderBottom: '1px solid #444', padding: '8px 0' }}>Subject</th>
              <th style={{ textAlign: 'left', borderBottom: '1px solid #444' }}>Marks Obtained</th>
              <th style={{ textAlign: 'left', borderBottom: '1px solid #444' }}>Max Marks</th>
              <th style={{ textAlign: 'left', borderBottom: '1px solid #444' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {studentMarks.map(mark => (
              <tr key={mark.id}>
                <td style={{ padding: '8px 0' }}>{mark.subject?.name}</td>
                <td>{mark.marksObtained}</td>
                <td>{mark.subject?.maxMarks}</td>
                <td style={{ color: mark.marksObtained >= mark.subject?.passingMarks ? '#28a745' : '#dc3545' }}>
                  {mark.marksObtained >= mark.subject?.passingMarks ? 'PASS' : 'FAIL'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {result && (
        <div style={{ padding: 20, background: '#1a1a2e', borderRadius: 10 }}>
          <h3>{selectedStudent?.name}'s Result</h3>
          <p><strong>Total Marks:</strong> {result.totalMarks} / {result.maxMarks}</p>
          <p><strong>Percentage:</strong> {result.percentage?.toFixed(2)}%</p>
          <p><strong>Grade:</strong> {result.grade}</p>
          <p><strong>Status:</strong> <span style={{ color: result.status === 'PASS' ? '#28a745' : '#dc3545' }}>{result.status}</span></p>
        </div>
      )}
    </div>
  );
}