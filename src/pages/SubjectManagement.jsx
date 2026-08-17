import { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';

export default function SubjectManagement() {
  const [subjects, setSubjects] = useState([]);
  const [formData, setFormData] = useState({ code: '', name: '', maxMarks: '', passingMarks: '' });
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchSubjects(); }, []);

  const fetchSubjects = async () => {
    try {
      const res = await api.get('/subjects');
      setSubjects(res.data);
    } catch (err) {
      console.log('Error loading subjects:', err);
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        code: formData.code,
        name: formData.name,
        maxMarks: parseInt(formData.maxMarks),
        passingMarks: parseInt(formData.passingMarks) || Math.floor(parseInt(formData.maxMarks) * 0.4)
      };
      if (editingId) {
        await api.put(`/subjects/${editingId}`, payload);
        setEditingId(null);
      } else {
        await api.post('/subjects', payload);
      }
      setFormData({ code: '', name: '', maxMarks: '', passingMarks: '' });
      fetchSubjects();
    } catch (err) {
      console.log('Error saving subject:', err);
    }
    setLoading(false);
  };

  const handleEdit = (subject) => {
    setFormData({
      code: subject.code || '',
      name: subject.name || '',
      maxMarks: subject.maxMarks || '',
      passingMarks: subject.passingMarks || ''
    });
    setEditingId(subject.id);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/subjects/${id}`);
      fetchSubjects();
    } catch (err) {
      console.log('Error deleting subject:', err);
    }
  };

  const handleCancelEdit = () => {
    setFormData({ code: '', name: '', maxMarks: '', passingMarks: '' });
    setEditingId(null);
  };

  return (
    <div style={{ color: '#fff', padding: 20 }}>
      <Navbar />
      <h2>Subject Management</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 15, marginBottom: 30 }}>
        <input type="text" name="code" placeholder="Subject Code (e.g. CS101)" value={formData.code} onChange={handleChange} required style={{ padding: 12, borderRadius: 5 }} />
        <input type="text" name="name" placeholder="Subject Name" value={formData.name} onChange={handleChange} required style={{ padding: 12, borderRadius: 5 }} />
        <input type="number" name="maxMarks" placeholder="Max Marks" value={formData.maxMarks} onChange={handleChange} required style={{ padding: 12, borderRadius: 5 }} />
        <input type="number" name="passingMarks" placeholder="Passing Marks" value={formData.passingMarks} onChange={handleChange} required style={{ padding: 12, borderRadius: 5 }} />
        <button type="submit" disabled={loading} style={{ padding: 12, background: '#4b7be0', color: '#fff', border: 'none', borderRadius: 5, cursor: 'pointer' }}>
          {loading ? 'Saving...' : editingId ? 'Update Subject' : 'Add Subject'}
        </button>
        {editingId && (
          <button type="button" onClick={handleCancelEdit} style={{ padding: 12, background: '#666', color: '#fff', border: 'none', borderRadius: 5, cursor: 'pointer' }}>
            Cancel
          </button>
        )}
      </form>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #444', padding: '8px 0' }}>Code</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #444' }}>Name</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #444' }}>Max Marks</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #444' }}>Passing Marks</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #444' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map(subject => (
            <tr key={subject.id}>
              <td style={{ padding: '8px 0' }}>{subject.code}</td>
              <td>{subject.name}</td>
              <td>{subject.maxMarks}</td>
              <td>{subject.passingMarks}</td>
              <td>
                <button onClick={() => handleEdit(subject)} style={{ marginRight: 8, padding: '6px 12px', background: '#e0a34b', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Edit</button>
                <button onClick={() => handleDelete(subject.id)} style={{ padding: '6px 12px', background: '#e04b4b', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}