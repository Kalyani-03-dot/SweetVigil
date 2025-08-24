import React, { useEffect } from 'react'; 
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './pages/Home';
import About from './pages/About';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import ContactUs from './pages/ContactUs';
import Navbar from './components/Navbar';
import SugarFormPage from './pages/SugarFormPage';
import ProtectedRoute from './components/ProtectedRoute';
import Register from './pages/Register';
import UserOwnPage from './pages/UserOwnPage';
import ForgotPasswordPage from './pages/ForgotPassWordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import ChatBot from './pages/ChatBot';

const router = createBrowserRouter([
  { path: "/", element: <><Navbar /><Home /></> },
  { path: "/about", element: <><Navbar /><About /></> },
  { path: "/contactus", element: <><Navbar /><ContactUs /></> },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  { path: "/user", element: <ProtectedRoute><UserOwnPage /></ProtectedRoute> },
  { path: "/dashboard", element: <ProtectedRoute><Dashboard /></ProtectedRoute> },
 
  { path: "/forgot-password", element: <ForgotPasswordPage /> },

  { path: "/reset-password", element: <ResetPasswordPage /> },
  
  { path: "/add-reading", element: <ProtectedRoute><SugarFormPage /></ProtectedRoute> },
]);

function App() {
  <div>
      <ChatBot />
    </div>
  return <RouterProvider router={router} />;
}

export default App;
