import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

const API = axios.create({ baseURL: 'http://localhost:8081/api' });

export default function MarksEntry() {
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [marks, setMarks] = useState([]);
  const [formData, setFormData] = useState({
    studentId: '',
    subjectId: '',
    marksObtained: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchStudents();
    fetchSubjects();
    fetchMarks();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await API.get('/students');
      setStudents(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchSubjects = async () => {
    try {
      const res = await API.get('/subjects');
      setSubjects(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchMarks = async () => {
    try {
      const res = await API.get('/marks');
      setMarks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const student = students.find(s => s.id === parseInt(formData.studentId));
      const subject = subjects.find(s => s.id === parseInt(formData.subjectId));

      await API.post('/marks', {
        student,
        subject,
        marksObtained: parseInt(formData.marksObtained)
      });

      setFormData({ studentId: '', subjectId: '', marksObtained: '' });
      fetchMarks();
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '0 40px' }}>
      <Navbar />
      <h2>📝 Enter Marks</h2>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 15, marginBottom: 30 }}>
        <select name="studentId" value={formData.studentId} onChange={handleChange} required style={{ padding: 12, borderRadius: 5 }}>
          <option value="">Select Student</option>
          {students.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>

        <select name="subjectId" value={formData.subjectId} onChange={handleChange} required style={{ padding: 12, borderRadius: 5 }}>
          <option value="">Select Subject</option>
          {subjects.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>

        <input
          type="number"
          name="marksObtained"
          placeholder="Marks Obtained"
          value={formData.marksObtained}
          onChange={handleChange}
          required
          style={{ padding: 12, borderRadius: 5 }}
        />

        <button type="submit" disabled={loading} style={{ padding: 12, background: '#667eea', color: 'white', border: 'none', borderRadius: 5, cursor: 'pointer' }}>
          {loading ? 'Adding...' : 'Add Marks'}
        </button>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#667eea', color: 'white' }}>
            <th style={{ padding: 12, textAlign: 'left' }}>Student</th>
            <th style={{ padding: 12, textAlign: 'left' }}>Subject</th>
            <th style={{ padding: 12, textAlign: 'left' }}>Marks</th>
          </tr>
        </thead>
        <tbody>
          {marks.map(mark => (
            <tr key={mark.id} style={{ borderBottom: '1px solid #333' }}>
              <td style={{ padding: 12 }}>{mark.student?.name}</td>
              <td style={{ padding: 12 }}>{mark.subject?.name}</td>
              <td style={{ padding: 12 }}>{mark.marksObtained}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
