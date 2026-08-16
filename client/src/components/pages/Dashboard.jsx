import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllStudents } from '../services/api';
import './Dashboard.css';

export default function StudentDashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getAllStudents()
      .then(res => {
        setStudents(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const handleLogout = () => {
    navigate('/');
  };

  if (loading) return <div className="dashboard-container"><h2>Loading...</h2></div>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>📊 Student Result System</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>

      <div className="dashboard-content">
        <h2>Student Results</h2>
        {students.length === 0 ? (
          <p>No students found</p>
        ) : (
          <table className="students-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Marks</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => {
                let grade = 'F';
                if (student.marks >= 90) grade = 'A';
                else if (student.marks >= 80) grade = 'B';
                else if (student.marks >= 70) grade = 'C';
                else if (student.marks >= 60) grade = 'D';

                return (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.marks}</td>
                    <td className={`grade grade-${grade}`}>{grade}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}