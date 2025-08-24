// import React, { useState } from "react";
// import { loginUser } from '../services/authAPI';


// const Login = () => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [age, setAge] = useState("");
//   const [password, setPassword] = useState("");
//   const [errors, setErrors] = useState({});

//   const validateEmail = (email) => {
//     return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.includes(".com");
//   };


 
// const handleSubmit = async (e) => {
//   e.preventDefault();
//   let newErrors = {};

//   if (!name.trim()) newErrors.name = "Name is required";
//   if (!validateEmail(email)) newErrors.email = "Invalid email (must contain .com)";
//   if (!age || age < 10 || age > 100) newErrors.age = "Age must be between 10-100";

//   setErrors(newErrors);

//   if (Object.keys(newErrors).length === 0) {
//     try {
//       const response = await loginUser({ name, email, age, password });
//       localStorage.setItem("email", email);  // Store for reuse
//       alert("Login successful!");
//       window.location.href = "/Dashboard";  // Redirect
//     } catch {
//       alert("Login failed. Please check your credentials.");
//     }
//   }
// };


//   return (
//     <div className="flex items-center justify-center min-h-screen bg-purple-100">
//       <div className="bg-white p-6 rounded-lg shadow-lg w-96 border-2 border-purple-400">
//         <h2 className="text-2xl font-bold mb-5 text-center text-purple-700">SweetVigil Login</h2>
//         <form onSubmit={handleSubmit}>
//           {/* Name Field */}
//           <div>
//             <label className="block text-sm font-medium">Name <span className="text-red-500">*</span></label>
//             <input
//               type="text"
//               className={`w-full p-2 border rounded mt-1 ${errors.name ? "border-red-500" : "border-gray-300"}`}
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//             />
//             {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
//           </div>

//           {/* Email Field */}
//           <div className="mt-3">
//             <label className="block text-sm font-medium">Email <span className="text-red-500">*</span></label>
//             <input
//               type="email"
//               className={`w-full p-2 border rounded mt-1 ${errors.email ? "border-red-500" : "border-gray-300"}`}
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//             {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
//           </div>

//           {/* Age Field */}
//           <div className="mt-3">
//             <label className="block text-sm font-medium">Age <span className="text-red-500">*</span></label>
//             <input
//               type="number"
//               className={`w-full p-2 border rounded mt-1 ${errors.age ? "border-red-500" : "border-gray-300"}`}
//               value={age}
//               onChange={(e) => setAge(e.target.value)}
//             />
//             {errors.age && <p className="text-red-500 text-xs">{errors.age}</p>}
//           </div>

//           {/* Password Field (No restrictions) */}
//           <div className="mt-3">
//             <label className="block text-sm font-medium">Password</label>
//             <input
//               type="password"
//               className="w-full p-2 border rounded mt-1 border-gray-300"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//             />
//           </div>

//           {/* Forgot Password */}
//           <div className="text-right mt-2">
//             <a href="#" className="text-purple-600 text-sm hover:underline">Forgot Password?</a>
//           </div>

//           {/* Submit Button */}
//           <button type="submit" className="w-full bg-purple-600 text-white p-2 rounded mt-4 hover:bg-purple-700">
//             Login
//           </button>

//           {/* Google Login */}
//           <div className="mt-4 text-center">
//             <button className="bg-red-500 text-white p-2 w-full rounded hover:bg-red-600">
//               Sign in with Google
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;

// import { useNavigate, Link } from "react-router-dom";
// import { useState } from "react";
// import { loginUser } from "../services/authAPI";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       await loginUser({ email, password });
//       localStorage.setItem("email", email);
//       navigate("/user");
//     } catch {
//       setError("Invalid credentials");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-purple-100">
//       <div className="bg-white p-6 rounded-lg shadow-lg w-96 border-2 border-purple-400">
//         <h2 className="text-2xl font-bold mb-5 text-center text-purple-700">SweetVigil Login</h2>
//         <form onSubmit={handleLogin}>
//           {/* Email */}
//           <div className="mb-3">
//             <label className="block text-sm font-medium">Email</label>
//             <input
//               type="email"
//               name="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full p-2 border rounded border-gray-300"
//               required
//             />
//           </div>

//           {/* Password */}
//           <div className="mb-3">
//             <label className="block text-sm font-medium">Password</label>
//             <input
//               type="password"
//               name="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full p-2 border rounded border-gray-300"
//               required
//             />
//           </div>

//           {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

//           <button type="submit" className="w-full bg-purple-600 text-white p-2 rounded hover:bg-purple-700 mt-3">
//             Login
//           </button>

//           <div className="text-center mt-3">
//             <p className="text-sm">
//               Not registered?{" "}
//               <Link to="/register" className="text-purple-700 underline">
//                 Register now
//               </Link>
//             </p>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;

import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { loginUser } from "../services/authAPI";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [backendError, setBackendError] = useState("");
  const navigate = useNavigate();

  const validate = () => {
    let newErrors = {};
    if (!email.includes("@") || !email.includes(".com"))
      newErrors.email = "Email must be valid and end with .com";
    if (password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    return newErrors;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      const response = await loginUser({ email, password });
      const token = response.token || "dummy_token"; // if backend doesn't send token yet
      const name = response.name || email; // use token if returned
      localStorage.setItem("email", email);
      localStorage.setItem("name", name);
      localStorage.setItem("token", token);
      // navigate("/user");

       navigate("/dashboard");
    } catch {
      setBackendError("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-purple-100">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96 border-2 border-purple-400">
        <h2 className="text-2xl font-bold mb-5 text-center text-purple-700">
          SweetVigil Login
        </h2>
        <form onSubmit={handleLogin}>
          {/* Email */}
          <div className="mb-3">
            <label className="block text-sm font-medium">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full p-2 border rounded mt-1 ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="block text-sm font-medium">
              Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full p-2 border rounded mt-1 ${
                errors.password ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">{errors.password}</p>
            )}
          </div>

          {/* Backend error */}
          {backendError && (
            <p className="text-sm text-red-600 mb-2">{backendError}</p>
          )}

          {/* Forgot Password */}
          <div className="text-right mt-2">
            <a href="#" className="text-purple-600 text-sm hover:underline">
              Forgot Password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-purple-600 text-white p-2 rounded mt-4 hover:bg-purple-700"
          >
            Login
          </button>

          {/* Google Login Placeholder */}
          <div className="mt-4 text-center">
            <button className="bg-red-500 text-white p-2 w-full rounded hover:bg-red-600">
              Sign in with Google
            </button>
          </div>

          {/* Link to Register */}
          <div className="text-center mt-3">
            <p className="text-sm">
              Not registered?{" "}
              <Link to="/register" className="text-purple-700 underline">
                Register now
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;

