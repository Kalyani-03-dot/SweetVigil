import axios from "axios";

const LOGIN_URL = "http://localhost:8080/user/login"; // adjust if needed

export const loginUser = async (loginData) => {
  try {
    const res = await axios.post(LOGIN_URL, loginData);
    return res.data;
  } catch (err) {
    console.error("Login error:", err);
    throw err;
  }
};





