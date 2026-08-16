import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

// API Instance
const API = axios.create({
    baseURL: 'http://localhost:8080/api',
});

// 1. Navigation Bar Component
function Navbar() {
  const navigate = useNavigate();
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 30px', background: '#333', color: 'white', alignItems: 'center' }}>
      <h2 style={{ margin: 0, fontSize: '20px' }}>Student Result System</h2>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/admin" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
        <Link to="/admin/add-result" style={{ color: 'white', textDecoration: 'none' }}>Add Result</Link>
        <button onClick={() => navigate('/')} style={{ padding: '6px 12px', background: '#dc3545', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>
          Logout
        </button>
      </div>
    </nav>
  );
}

// 2. Login Component
function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (role === 'student') {
      navigate('/student');
    } else {
      navigate('/admin');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '100px auto', textAlign: 'center', fontFamily: 'Arial' }}>
      <h1>Student Result System</h1>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: '15px' }}>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }} required />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }} required />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <select value={role} onChange={(e) => setRole(e.target.value)} style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}>
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <button type="submit" style={{ padding: '10px 20px', width: '100%', background: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}>Login</button>
      </form>
    </div>
  );
}

// 3. Dashboard Component
function Dashboard() {
  const navigate = useNavigate();
  return (
    <div>
      <Navbar />
      <div style={{ padding: '40px', fontFamily: 'Arial' }}>
        <h1>Dashboard</h1>
        <p>Welcome to the portal!</p>
        <button onClick={() => navigate('/admin/add-result')} style={{ padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', cursor: 'pointer' }}>
          Add New Result
        </button>
      </div>
    </div>
  );
}

// 4. Result Form Component
function ResultForm() {
  const [studentId, setStudentId] = useState('');
  const [name, setName] = useState('');
  const [marks, setMarks] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/students', { studentId, name, marks });
      alert('Result added successfully!');
      navigate('/admin');
    } catch (error) {
      console.error('Error adding result:', error);
      alert('Failed to add result. Make sure your Spring Boot backend is running.');
    }
  };

  return (
    <div>
      <Navbar />
      <div style={{ maxWidth: '400px', margin: '50px auto', fontFamily: 'Arial' }}>
        <h2>Add Student Result</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Student ID:</label>
            <input type="text" value={studentId} onChange={(e) => setStudentId(e.target.value)} style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} required />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Student Name:</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} required />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Marks:</label>
            <input type="number" value={marks} onChange={(e) => setMarks(e.target.value)} style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} required />
          </div>
          <button type="submit" style={{ padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', cursor: 'pointer', width: '100%' }}>Save Result</button>
        </form>
      </div>
    </div>
  );
}

// Main App Router
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/student" element={<Dashboard />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/add-result" element={<ResultForm />} />
      </Routes>
    </Router>
  );
}