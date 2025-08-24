import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/user/send-forgot-otp", { email });
      localStorage.setItem("resetEmail", email);
      setMsg("OTP sent to your email.");
      setTimeout(() => navigate("/verify-forgot-otp"), 2000);
    } catch (err) {
      setMsg("Error: " + err.response?.data || "Something went wrong.");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold text-purple-700 mb-4">Forgot Password</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="email"
          placeholder="Enter your registered email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <button className="w-full bg-purple-600 text-white py-2 rounded">
          Send OTP
        </button>
        {msg && <p className="text-purple-700">{msg}</p>}
      </form>
    </div>
  );
};

export default ForgotPasswordPage;
