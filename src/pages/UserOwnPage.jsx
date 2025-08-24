import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import ChatBot from "./ChatBot"; // ✅ Make sure path is correct

const UserOwnPage = () => {
  const [data, setData] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const email = localStorage.getItem("email");
  const name = localStorage.getItem("name") || email?.split("@")[0] || "User";
  const initials = name.charAt(0).toUpperCase();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const email = localStorage.getItem("email");

    if (!token || !email) {
      setIsAuthenticated(false);
    } else {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated === true) {
      axios
        .get(`http://localhost:8080/api/sugar-levels?email=${email}`)
        .then((res) => {
          const sortedData = res.data.sort((a, b) =>
            new Date(b.date + "T" + b.time) - new Date(a.date + "T" + a.time)
          );
          setData(sortedData);
        })
        .catch((err) => console.error("Fetch failed", err));
    }
  }, [email, isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated === false) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  if (isAuthenticated === null) return null;

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="flex flex-col min-h-screen bg-purple-100 relative">
      {/* Top Navbar */}
      <header className="flex justify-between items-center bg-white shadow p-4 border-b-2 border-purple-300">
        <div className="flex items-center gap-3">
          <img
            src="/Caring_bear.png"
            alt="Logo"
            className="w-10 h-10 rounded-full border border-purple-400"
          />
          <h1 className="text-xl font-bold text-purple-700">SweetVigil</h1>
        </div>

        <div className="relative group">
          <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center cursor-pointer font-bold">
            {initials}
          </div>
          {/* Dropdown */}
          <div className="absolute right-0 mt-2 w-40 bg-white shadow-md border rounded hidden group-hover:block">
            <p className="px-4 py-2 text-sm text-gray-700 border-b">{email}</p>
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-sm hover:bg-purple-100"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Content Area */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-lg p-6 border-r border-purple-300">
          <nav className="space-y-4">
            <Link
              to="/dashboard"
              className="block p-2 rounded hover:bg-purple-200 text-purple-700 font-medium"
            >
              Dashboard
            </Link>
            <Link
              to="/add-reading"
              className="block p-2 rounded hover:bg-purple-200 text-purple-700 font-medium"
            >
              Add Reading
            </Link>
            <span className="block p-2 bg-purple-200 text-purple-900 rounded font-semibold">
              Your History
            </span>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          <h1 className="text-3xl font-bold text-center mb-6 text-purple-800">
            Your Sugar Level History
          </h1>

          {Object.entries(
            data.reduce((acc, item) => {
              acc[item.date] = acc[item.date] || [];
              acc[item.date].push(item);
              return acc;
            }, {})
          ).map(([date, readings], idx) => (
            <div key={idx} className="bg-white p-4 rounded shadow border border-purple-300 mb-4">
              <h3 className="text-lg font-semibold text-purple-700 mb-2">{date}</h3>
              <ul className="space-y-2">
                {readings.map((reading, rIdx) => (
                  <li key={rIdx} className="border-l-4 border-purple-400 pl-3 group">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-700 font-medium">{reading.time}</span>
                      <span className="text-purple-700 font-bold">{reading.value} mg/dL</span>
                    </div>
                    <div className="text-xs text-gray-500 group-hover:text-black italic transition">
                      ({reading.type})
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="bg-white p-6 rounded shadow-md border border-purple-300">
            <h2 className="text-xl font-bold text-purple-700 mb-4 text-center">
              Sugar Level Over Time
            </h2>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis domain={["auto", "auto"]} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#7e22ce"
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </main>
      </div>

      {/* ✅ ChatBot fixed at bottom-right */}
      <ChatBot />
    </div>
  );
};

export default UserOwnPage;
