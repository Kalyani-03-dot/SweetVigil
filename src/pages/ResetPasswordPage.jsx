import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ResetPasswordPage = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [msg, setMsg] = useState("");
  const email = localStorage.getItem("resetEmail");
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setMsg("Passwords do not match.");
      return;
    }

    try {
      await axios.post("http://localhost:8080/user/reset-password", {
        email,
        newPassword: password,
      });
      setMsg("Password reset successful!");
      localStorage.removeItem("resetEmail");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setMsg("Error resetting password.");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold text-purple-700 mb-4">Reset Password</h2>
      <form onSubmit={handleReset} className="space-y-3">
        <input
          type="password"
          placeholder="New Password"
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full p-2 border rounded"
        />
        <input
          type="password"
          placeholder="Confirm Password"
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          className="w-full p-2 border rounded"
        />
        <button className="w-full bg-purple-600 text-white py-2 rounded">
          Reset Password
        </button>
        {msg && <p className="text-purple-700">{msg}</p>}
      </form>
    </div>
  );
};

export default ResetPasswordPage;
