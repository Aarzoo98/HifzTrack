import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.MODE === "development"
      ? "http://localhost:3000" // local backend
      : "https://your-production-backend-url.com", // change this later after deployment

  headers: {
    "Content-Type": "application/json",
  },
});

export default api;