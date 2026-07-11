import axios from "axios";

const api = axios.create({
  baseURL: "https://ce.judge0.com",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;