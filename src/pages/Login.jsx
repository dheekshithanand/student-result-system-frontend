import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await loginUser({ username, password });
      if (res.data.message === "Login successful") {
        login(username);
        navigate("/dashboard");
      } else {
        setError(res.data.message || "Invalid username or password");
      }
    } catch {
      setError("Invalid username or password");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "100px auto", textAlign: "center", fontFamily: "Arial" }}>
      <h1>Student Result System</h1>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: "15px" }}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: "100%", padding: "10px", boxSizing: "border-box" }}
            required
          />
        </div>
        <div style={{ marginBottom: "15px" }}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", padding: "10px", boxSizing: "border-box" }}
            required
          />
        </div>
        {error && <p style={{ color: "salmon" }}>{error}</p>}
        <button
          type="submit"
          style={{ padding: "10px 20px", width: "100%", background: "#007bff", color: "white", border: "none", cursor: "pointer" }}
        >
          Login
        </button>
      </form>
    </div>
  );
}