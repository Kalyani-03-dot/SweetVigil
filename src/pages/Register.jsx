import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { registerUser } from "../services/registerAPI";


const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    password: "",
    confirmPassWord: ""
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.length < 3 || formData.name.length > 10) {
      newErrors.name = "Name must be between 3 and 10 characters";
    }
    if (!formData.age || formData.age < 10 || formData.age > 100)
      newErrors.age = "Age must be between 10-100";
    if (!formData.email.includes("@") || !formData.email.endsWith(".com"))
      newErrors.email = "Valid email required (must end with .com)";
    if (!formData.password)
      newErrors.password = "Password is required";
    if (formData.password !== formData.confirmPassWord)
      newErrors.confirmPassWord = "Passwords do not match";
    return newErrors;
  };

 

  const [loading, setLoading] = useState(false);
  const name = localStorage.getItem("name") || "User";

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);

    try {
      const response = await registerUser(formData);
      alert("Registered successfully!");
      navigate("/login");
    } catch (error) {
      console.error("Registration Error:", error.response?.data || error.message);
      
      if (typeof error.response?.data === "string") {
        setErrors((prev) => ({ ...prev, general: error.response.data }));
      } else {
        setErrors((prev) => ({ ...prev, general: "Registration failed. Try again." }));
      }
    } finally {
      setLoading(false);
    }
  };



const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData((prevData) => ({ ...prevData, [name]: value }));

  // Live password validation
  if (name === "name") {
    if (!value.trim()) {
      setErrors((prev) => ({ ...prev, name: "Name is required" }));
    } else if (value.length < 3 || value.length > 10) {
      setErrors((prev) => ({ ...prev, name: "Name must be between 3 and 10 characters" }));
    } else {
      setErrors((prevErrors) => {
        const { name, ...rest } = prevErrors;
        return rest;
      });
    }
  }

  if (name === "password") {
    if (value.length < 8) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        password: "Password must be at least 8 characters"
      }));
    } else if (!/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%^&+=!]).*/.test(value)) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        password: "Include uppercase, lowercase, number, and special character"
      }));
    } else {
      setErrors((prevErrors) => {
        const { password, ...rest } = prevErrors;
        return rest;
      });
    }
  }

  // Live confirm password validation
  if (name === "confirmPassWord") {
    if (value !== formData.password) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        confirmPassWord: "Passwords do not match"
      }));
    } else {
      setErrors((prevErrors) => {
        const { confirmPassWord, ...rest } = prevErrors;
        return rest;
      });
    }
  }
};


const handleLogout = () => {
  alert("You've been logged out!");
  localStorage.clear();
  navigate("/login");
};



  return (
    <div className="flex items-center justify-center min-h-screen bg-purple-100">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96 border-2 border-purple-400">
        <h2 className="text-2xl font-bold mb-5 text-center text-purple-700">
          SweetVigil Registration
        </h2>
        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-3">
            <label className="block text-sm font-medium">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full p-2 border rounded ${errors.name ? "border-red-500" : "border-gray-300"}`}
            />
            {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
          </div>

          {/* Age */}
          <div className="mb-3">
            <label className="block text-sm font-medium">Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className={`w-full p-2 border rounded ${errors.age ? "border-red-500" : "border-gray-300"}`}
            />
            {errors.age && <p className="text-xs text-red-500">{errors.age}</p>}
          </div>

          {/* Email Input */}
          <div className="mb-3">
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full p-2 border rounded ${errors.email ? "border-red-500" : "border-gray-300"}`}
            />
            {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
          </div>


          {/* Password */}
          <div className="mb-3">
            <label className="block text-sm font-medium">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full p-2 border rounded ${errors.password ? "border-red-500" : "border-gray-300"}`}
            />
            {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
          </div>

          {/* Confirm PassWord */}
          <div className="mb-3">
            <label className="block text-sm font-medium">Confirm Password</label>
            <input
              type="password"
              name="confirmPassWord"
              value={formData.confirmPassWord}
              onChange={handleChange}
              className={`w-full p-2 border rounded ${errors.confirmPassWord ? "border-red-500" : "border-gray-300"}`}
            />
            {errors.confirmPassWord && <p className="text-xs text-red-500">{errors.confirmPassWord}</p>}
          </div>

          {errors.general && (
              <p className="text-sm text-red-600 text-center mb-2">{errors.general}</p>
            )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-purple-600 text-white p-2 rounded mt-3 ${
              loading ? "opacity-50 cursor-not-allowed" : "hover:bg-purple-700"
            }`}
          >
            {loading ? "Registering..." : "Register"}
          </button>


          <div className="text-center mt-3">
            <p className="text-sm">
              Already registered?{" "}
              <button
                onClick={() => navigate("/login")}
                className="text-purple-700 underline"
              >
                Login here
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
