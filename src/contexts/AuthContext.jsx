import React from "react";
import { createContext, useState, useEffect } from "react";
import restaurantApi from "../api/restaurantApi";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Optional: load saved user from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const login = async (credentials) => {
    const result = await restaurantApi.login(credentials);
    setUser(result);

    localStorage.setItem("user", JSON.stringify(result));

    return result;
  };

  const register = async (data) => {
    return await restaurantApi.register(data);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const value = {
    user,
    isLoggedIn: !!user,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
