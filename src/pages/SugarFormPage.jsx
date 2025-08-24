import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import SugarForm from '../components/SugarForm';
import { useNavigate } from 'react-router-dom'; // ✅ Import useNavigate

const SugarFormPage = () => {
  const navigate = useNavigate(); // ✅ Call inside the component

  useEffect(() => {
    const token = localStorage.getItem("token");
    const email = localStorage.getItem("email");

    if (!token || !email) {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-purple-100">
      <Navbar />
      <div className="flex justify-center mt-8">
        <div className="bg-white p-6 rounded-lg shadow-md border-2 border-purple-400 w-full max-w-md">
          <h2 className="text-xl font-bold text-center text-purple-700 mb-4">
            Add Sugar Reading
          </h2>
          <SugarForm />
        </div>
      </div>
    </div>
  );
};

export default SugarFormPage;
