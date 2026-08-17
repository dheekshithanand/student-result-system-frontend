import { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';

export default function MarksEntry() {
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [marks, setMarks] = useState([]);
  const [formData, setFormData] = useState({ studentId: '', subjectId: '', marksObtained: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchStudents();
    fetchSubjects();
    fetchMarks();
  }, []);

  const fetchStudents = async () => {
    try { const res = await api.get('/students'); setStudents(res.data); } catch (err) { console.log(err); }
  };
  const fetchSubjects = async () => {
    try { const res = await api.get('/subjects'); setSubjects(res.data); } catch (err) { console.log(err); }
  };
  const fetchMarks = async () => {
    try { const res = await api.get('/marks'); setMarks(res.data); } catch (err) { console.log(err); }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/marks', {
        studentId: parseInt(formData.studentId),
        subjectId: parseInt(formData.subjectId),
        marksObtained: parseInt(formData.marksObtained)
      });
      setFormData({ studentId: '', subjectId: '', marksObtained: '' });
      fetchMarks();
    } catch (err) { console.log(err); }
    setLoading(false);
  };

  return (
    <div style={{ color: '#fff', padding: 20 }}>
      <Navbar />
      <h2>Enter Marks</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 15, marginBottom: 30 }}>
        <select name="studentId" value={formData.studentId} onChange={handleChange} required style={{ padding: 12, borderRadius: 5 }}>
          <option value="">Select Student</option>
          {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <select name="subjectId" value={formData.subjectId} onChange={handleChange} required style={{ padding: 12, borderRadius: 5 }}>
          <option value="">Select Subject</option>
          {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <input type="number" name="marksObtained" placeholder="Marks Obtained" value={formData.marksObtained} onChange={handleChange} required style={{ padding: 12, borderRadius: 5 }} />
        <button type="submit" disabled={loading} style={{ padding: 12, background: '#4b7be0', color: 'white', border: 'none', borderRadius: 5, cursor: 'pointer' }}>
          {loading ? 'Adding...' : 'Add Marks'}
        </button>
      </form>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #444', padding: '8px 0' }}>Student</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #444' }}>Subject</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #444' }}>Marks</th>
          </tr>
        </thead>
        <tbody>
          {marks.map(mark => (
            <tr key={mark.id}>
              <td style={{ padding: '8px 0' }}>{mark.student?.name}</td>
              <td>{mark.subject?.name}</td>
              <td>{mark.marksObtained}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}