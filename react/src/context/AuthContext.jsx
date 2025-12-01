import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    user: null,
    permissions: [],
    token: null,
  });

  const login = async (email, password) => {
    // Simulación de login
    if (email === "admin@test.com" && password === "123") {
      setAuth({
        isAuthenticated: true,
        user: { name: "Administrador", role: "admin" },
        permissions: ["view_dashboard", "view_devices", "edit_devices"],
        token: "fake-token-123",
      });
      return true;
    }

    return false;
  };

  const logout = () =>
    setAuth({
      isAuthenticated: false,
      user: null,
      permissions: [],
      token: null,
    });

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
