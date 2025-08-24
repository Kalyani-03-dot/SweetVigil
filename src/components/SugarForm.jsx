import { useState } from "react";
import { addSugarReading } from "../services/sugarAPI";

const SugarForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    type: "fasting",
    date: "",
    time: "",
    value: ""
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

 const handleSubmit = async (e) => {
    e.preventDefault();

    const email = localStorage.getItem("email");
    const payload = {
      ...formData,
      email: email || "", // ⬅️ Get email from localStorage
      date: new Date(formData.date).toISOString().split("T")[0],
      time: formData.time.padStart(5, "0"),
    };

    console.log("Sending:", payload);

    try {
      await addSugarReading(payload);
      alert("Reading saved!");
    } catch (error) {
      console.error("Error:", error.response?.data || error.message);
      alert("Failed to save reading.");
    }
  };


  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Email */}
      <div className="text-sm text-purple-800 mb-2 font-semibold">
        For: {formData.email}
      </div>

      {/* Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Reading Type</label>
        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded"
        >
          <option value="fasting">Fasting</option>
          <option value="post">Post</option>
          <option value="random">Random</option>
        </select>
      </div>

      {/* Date */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Date</label>
        <input
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      {/* Time */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Time</label>
        <input
          name="time"
          type="time"
          value={formData.time}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      {/* Value */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Sugar Value (mg/dL)</label>
        <input
          name="value"
          type="number"
          value={formData.value}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-purple-600 text-white p-2 rounded hover:bg-purple-700"
      >
        Submit Reading
      </button>
    </form>
  );
};

export default SugarForm;
