import React, { useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [calorieResult, setCalorieResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const isAuthenticated = localStorage.getItem("token") !== null;

  const handleImageUpload = async () => {
    if (!selectedImage || !isAuthenticated) return;

    const formData = new FormData();
    formData.append('file', selectedImage);

    try {
      setLoading(true);

      const response = await axios.post('http://localhost:8080/api/ai/image-upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setCalorieResult(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error uploading image:', error);
      setLoading(false);
    }
  };

  return (
    <div className="bg-purple-100 text-gray-900 min-h-screen">
      <header className="bg-purple-600 text-white py-6 text-center">
        <h1 className="text-4xl font-bold">Dashboard</h1>
        <p className="mt-2 text-lg">Welcome to your Sweetvigil dashboard</p>
      </header>

      <section className="container mx-auto py-12 px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-white rounded-lg shadow-md border border-purple-300">
            <h3 className="text-xl font-bold text-purple-700">Blood Sugar Levels</h3>
            <p className="mt-2">Track and analyze your latest readings.</p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-md border border-purple-300">
            <h3 className="text-xl font-bold text-purple-700">AI-Generated Insights</h3>
            <p className="mt-2">Get personalized recommendations.</p>
          </div>

          {/* 🧠 AI Image Recognition */}
          <div className="p-6 bg-white rounded-lg shadow-md border border-purple-300">
            <h3 className="text-xl font-bold text-purple-700">AI Food Calorie Detector</h3>
            <p className="mt-2 mb-4">Upload food image to estimate calories.</p>
            
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setSelectedImage(e.target.files[0])}
              className="mb-4"
              disabled={!isAuthenticated}
            />
            
            <button
              onClick={handleImageUpload}
              disabled={!isAuthenticated}
              className={`px-4 py-2 rounded text-white ${
                isAuthenticated ? "bg-purple-600 hover:bg-purple-700" : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              {loading ? "Analyzing..." : "Upload & Analyze"}
            </button>

            {!isAuthenticated && (
              <p className="text-sm text-red-500 mt-2">Please login to use this feature.</p>
            )}

            {calorieResult && (
              <div className="mt-4 text-sm text-left">
                <strong>Estimated Calories:</strong> {calorieResult.calories} kcal<br />
                <strong>Detected Food:</strong> {calorieResult.foodName}
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="bg-purple-900 text-white text-center py-6 mt-12">
        <p>&copy; 2025 Sweetvigil. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Dashboard;
