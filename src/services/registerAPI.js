import axios from "axios";

const API_URL = "http://localhost:8080/user/register";

export const registerUser = async (userData) => {
  return await axios.post(API_URL, userData);
};
