import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./LoginModal.css";

const LoginModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });

  if (!isOpen) return null;

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      Swal.fire({
        icon: "warning",
        title: "Missing Data",
        text: "Please fill out all fields.",
        confirmButtonColor: "#257A75",
        background: "#1C1F2B",
        color: "#F5F5F5",
      });
      return;
    }

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        Swal.fire({
          icon: "error",
          title: "Login Failed",
          text: data.message || "Invalid credentials",
          confirmButtonColor: "#257A75",
          background: "#1C1F2B",
          color: "#F5F5F5",
        });
        return;
      }

      localStorage.setItem("token", data.token);
      setFormData({ email: "", password: "" });

      Swal.fire({
        icon: "success",
        title: "It is a pleasure to have you!",
        text: "Login successful.",
        confirmButtonColor: "#257A75",
        background: "#1C1F2B",
        color: "#F5F5F5",
      }).then(() => {
        onClose();
        navigate("/notepad");
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: "Please try again later.",
        confirmButtonColor: "#257A75",
        background: "#1C1F2B",
        color: "#F5F5F5",
      });
      console.error(error);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>
          ×
        </button>
        <h2 className="text-color">Login</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            minLength={15}
            maxLength={50}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            minLength={8}
            maxLength={20}
          />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
