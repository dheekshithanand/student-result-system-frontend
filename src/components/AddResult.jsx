import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

export default function AddResult() {
  const [studentId, setStudentId] = useState('');
  const [name, setName] = useState('');
  const [marks, setMarks] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/students', { studentId, name, marks: Number(marks) });
      alert('Result added successfully!');
      navigate('/admin');
    } catch (error) {
      console.error('Error adding result:', error);
      alert('Failed to add result. Ensure your Spring Boot backend is running.');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '30px', background: '#1e1e1e', color: '#fff', borderRadius: '8px', fontFamily: 'Arial' }}>
      <h2>Add Student Result</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Student ID:</label>
          <input
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #444', background: '#2a2a2a', color: '#fff' }}
            required
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Student Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #444', background: '#2a2a2a', color: '#fff' }}
            required
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Marks:</label>
          <input
            type="number"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #444', background: '#2a2a2a', color: '#fff' }}
            required
          />
        </div>
        <button type="submit" style={{ padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '100%', fontWeight: 'bold' }}>
          Save Result
        </button>
      </form>
      <br />
      <button onClick={() => navigate('/admin')} style={{ background: 'none', border: 'none', color: '#4da6ff', cursor: 'pointer', padding: 0 }}>
        &larr; Back to Admin Panel
      </button>
    </div>
  );
}
