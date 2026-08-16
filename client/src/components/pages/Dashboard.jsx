import React, { useEffect, useState } from 'react';
import API from '../services/api';

export default function Dashboard() {
  const [results, setResults] = useState([]);
  const [formData, setFormData] = useState({ studentName: '', score: '' });

  // 1. READ: Fetch all results on component load
  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = () => {
    API.get('/api/results')
      .then(response => {
        setResults(response.data);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      });
  };

  // 2. CREATE: Add a new result record
  const handleCreate = (e) => {
    e.preventDefault();
    API.post('/api/results', formData)
      .then(response => {
        setResults([...results, response.data]); // Update UI state
        setFormData({ studentName: '', score: '' }); // Reset form
      })
      .catch(error => console.error('Error creating record:', error));
  };

  // 3. DELETE: Remove a record by ID
  const handleDelete = (id) => {
    API.delete(`/api/results/${id}`)
      .then(() => {
        setResults(results.filter(result => result.id !== id)); // Remove from UI
      })
      .catch(error => console.error('Error deleting record:', error));
  };

  return (
    <div>
      <h2>Dashboard</h2>

      {/* Simple Form for CREATE */}
      <form onSubmit={handleCreate}>
        <input 
          type="text" 
          placeholder="Student Name" 
          value={formData.studentName}
          onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
        />
        <input 
          type="number" 
          placeholder="Score" 
          value={formData.score}
          onChange={(e) => setFormData({ ...formData, score: e.target.value })}
        />
        <button type="submit">Add Result</button>
      </form>

      {/* READ: Display Data */}
      <ul>
        {results.map(result => (
          <li key={result.id}>
            {result.studentName} - Score: {result.score}
            <button onClick={() => handleDelete(result.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}