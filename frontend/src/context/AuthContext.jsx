import { createContext, useState } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const login = async (email) => {
    try {
      // call backend login endpoint
      const res = await axios.post("http://localhost:5000/api/auth/login", { email });

      // store token and minimal user info for app
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify({ name: res.data.name, email: res.data.email }));

      // set state
      setToken(res.data.token);
      setUser({ name: res.data.name, email: res.data.email });

      // set axios default authorization header for convenience
      axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;

      return res.data;
    } catch (err) {
      // bubble up error for UI to display
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    delete axios.defaults.headers.common['Authorization'];
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
