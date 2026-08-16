import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

export default function AdminPanel() {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await API.get('/students');
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const handleCalculate = async (id) => {
    try {
      await API.post(`/results/calculate/${id}`);
      alert('Result calculated successfully!');
      navigate(`/result/${id}`);
    } catch (error) {
      console.error(error);
      alert('Failed to calculate result. Ensure marks are entered for this student.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this student?')) {
      await API.delete(`/students/${id}`);
      fetchStudents();
    }
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial', maxWidth: '900px', margin: '0 auto', color: '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Admin Dashboard - Student Result Management</h2>
        <div>
          <button onClick={() => navigate('/admin/add-result')} style={{ padding: '10px 15px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '10px' }}>+ Add Student</button>
          <button onClick={() => navigate('/admin/marks-entry')} style={{ padding: '10px 15px', background: '#ffc107', color: '#000', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '10px', fontWeight: 'bold' }}>+ Enter Marks</button>
          <button onClick={() => navigate('/')} style={{ padding: '10px 15px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
        </div>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#1e1e1e', borderRadius: '8px', overflow: 'hidden' }}>
        <thead>
          <tr style={{ background: '#333', textAlign: 'left' }}>
            <th style={{ padding: '12px' }}>ID</th>
            <th style={{ padding: '12px' }}>Name</th>
            <th style={{ padding: '12px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id} style={{ borderBottom: '1px solid #444' }}>
              <td style={{ padding: '12px' }}>{s.studentId}</td>
              <td style={{ padding: '12px' }}>{s.name}</td>
              <td style={{ padding: '12px' }}>
                <button onClick={() => handleCalculate(s.id)} style={{ padding: '6px 10px', background: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '8px' }}>Calculate Result</button>
                <button onClick={() => handleDelete(s.id)} style={{ padding: '6px 10px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
