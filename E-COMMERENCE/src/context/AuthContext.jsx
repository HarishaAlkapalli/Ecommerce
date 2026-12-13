
import {
  createContext,
  useState
} from "react";

import api from "../services/api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {

  // Restore logged-in user from localStorage
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("shophub-token");
    const savedUser = localStorage.getItem("shophub-user");

    if (token && savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch (error) {
        console.error("Error restoring user:", error);
        localStorage.removeItem("shophub-token");
        localStorage.removeItem("shophub-user");
      }
    }

    return null;
  });

  // Register a new customer
  const registerUser = async (name, email, contactNumber, password) => {
    try {
      const response = await api.post("/auth/register", {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        contactNumber: contactNumber.trim(),
        password
      });

      return {
        success: true,
        message: response.data.message || "Registration successful!"
      };

    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Registration failed. Please try again."
      };
    }
  };

  // Login using Spring Boot backend
  const login = async (email, password) => {
    try {
      const response = await api.post("/auth/login", {
        email: email.trim().toLowerCase(),
        password
      });

      const authData = response.data;

      if (!authData.token) {
        throw new Error("Token not received from backend");
      }

      // Save JWT token
      localStorage.setItem("shophub-token", authData.token);

      // Save customer details (never save password)
      const loggedInUser = {
        id: authData.id,
        name: authData.name,
        email: authData.email,
        contactNumber: authData.contactNumber,
        role: authData.role
      };

      localStorage.setItem(
        "shophub-user",
        JSON.stringify(loggedInUser)
      );

      setUser(loggedInUser);

      return {
        success: true,
        message: "Login successful!",
        user: loggedInUser
      };

    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          error.message ||
          "Invalid email or password."
      };
    }
  };

  // Update profile locally
  const updateUser = (updatedData) => {
    if (!user) return;

    const updatedUser = {
      ...user,
      ...updatedData
    };

    localStorage.setItem(
      "shophub-user",
      JSON.stringify(updatedUser)
    );

    setUser(updatedUser);
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("shophub-token");
    localStorage.removeItem("shophub-user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        users: [],
        isLoggedIn: Boolean(user),
        registerUser,
        login,
        logout,
        updateUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
