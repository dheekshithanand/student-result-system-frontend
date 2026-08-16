import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Perform any cleanup or token removal here if needed
    navigate('/');
  };

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 30px', background: '#333', color: 'white', fontFamily: 'Arial', alignItems: 'center' }}>
      <h2 style={{ margin: 0, fontSize: '20px' }}>Student Result System</h2>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/admin" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
        <Link to="/admin/add-result" style={{ color: 'white', textDecoration: 'none' }}>Add Result</Link>
        <button 
          onClick={handleLogout}
          style={{ padding: '6px 12px', background: '#dc3545', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
