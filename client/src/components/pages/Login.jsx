import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      if (role === 'student') {
        navigate('/dashboard');
      } else {
        navigate('/admin');
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Student Result System</h1>
        <p>Welcome Back!</p>
        <form onSubmit={handleLogin}>
          <input 
            type="email" 
            placeholder="📧 Email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input 
            type="password" 
            placeholder="🔒 Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="student">👨‍🎓 Student</option>
            <option value="admin">👨‍💼 Admin</option>
          </select>
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}