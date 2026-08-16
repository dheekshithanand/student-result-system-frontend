import { useState, useEffect } from 'react';
import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:8081/api' });

export default function SubjectManagement() {
  const [subjects, setSubjects] = useState([]);
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    maxMarks: '',
    passingMarks: ''
  });
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const res = await API.get('/subjects');
      setSubjects(res.data);
    } catch (err) {
      console.log('Error loading subjects:', err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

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
        await API.put(`/subjects/${editingId}`, payload);
        setEditingId(null);
      } else {
        await API.post('/subjects', payload);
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
      await API.delete(`/subjects/${id}`);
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
    <div className="subject-management">
      <h2>📚 Subject Management</h2>

      <form onSubmit={handleSubmit} className="subject-form">
        <input
          type="text"
          name="code"
          placeholder="Subject Code (e.g. CS101)"
          value={formData.code}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="name"
          placeholder="Subject Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="maxMarks"
          placeholder="Max Marks"
          value={formData.maxMarks}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="passingMarks"
          placeholder="Passing Marks"
          value={formData.passingMarks}
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : editingId ? 'Update Subject' : 'Add Subject'}
        </button>
        {editingId && (
          <button type="button" onClick={handleCancelEdit} className="cancel-btn">
            Cancel
          </button>
        )}
      </form>

      <table className="subjects-table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Max Marks</th>
            <th>Passing Marks</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map(subject => (
            <tr key={subject.id}>
              <td>{subject.code}</td>
              <td>{subject.name}</td>
              <td>{subject.maxMarks}</td>
              <td>{subject.passingMarks}</td>
              <td>
                <button onClick={() => handleEdit(subject)} className="edit-btn">
                  Edit
                </button>
                <button onClick={() => handleDelete(subject.id)} className="delete-btn">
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