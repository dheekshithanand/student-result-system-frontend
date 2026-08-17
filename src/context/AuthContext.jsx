import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => localStorage.getItem("srs_user") || null);

  const login = (username) => {
    localStorage.setItem("srs_user", username);
    setUser(username);
  };

  const logout = () => {
    localStorage.removeItem("srs_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}