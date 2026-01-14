import axios from "axios";

const API_URL = "http://localhost:8081/api/auth";

export const registerUser = (user) => axios.post(`${API_URL}/register`, user);

export const loginUser = async (user) => {
  const response = await axios.post(`${API_URL}/login`, user);
  return response.data;
};