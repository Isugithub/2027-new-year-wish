
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const saveMessage = async (messageData) => {
  const response = await api.post("/messages", messageData);
  return response.data;
};

export const getMessageCount = async () => {
  const response = await api.get("/messages/count");
  return response.data.count;
};

export default api;
