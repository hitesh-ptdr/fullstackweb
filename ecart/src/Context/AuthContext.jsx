import { createContext, useState, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // ✅ Safe localStorage parsing
  const getStoredUser = () => {
    try {
      const user = localStorage.getItem("user");
      return user ? JSON.parse(user) : null;
    } catch {
      return null;
    }
  };

  const [user, setUser] = useState(getStoredUser());

  // Register
  const register = async (name, email, password) => {
    try {
      const res = await axios.post("http://localhost:3000/api/auth/register", { name, email, password });
      const { user: newUser, token } = res.data || {};
      if (!newUser || !token) {
        toast.error("Invalid response from server");
        return;
      }
      setUser(newUser);
      localStorage.setItem("user", JSON.stringify(newUser));
      localStorage.setItem("token", token);
      toast.success("✅ Registered successfully!");
      return res.data;
    } catch (err) {
      console.error("Register Error:", err);
      toast.error(err.response?.data?.message || "Registration failed");
      throw err;
    }
  };

  // Login
  const login = async (email, password) => {
    try {
      const res = await axios.post("http://localhost:3000/api/auth/login", { email, password });
      const { user: loggedInUser, token } = res.data || {};
      if (!loggedInUser || !token) {
        toast.error("Invalid response from server");
        return;
      }
      setUser(loggedInUser);
      localStorage.setItem("user", JSON.stringify(loggedInUser));
      localStorage.setItem("token", token);
      toast.success("✅ Logged in successfully!");
      return res.data;
    } catch (err) {
      console.error("Login Error:", err);
      toast.error(err.response?.data?.message || "Login failed");
      throw err;
    }
  };

  // Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    toast.info("👋 Logged out successfully");
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
