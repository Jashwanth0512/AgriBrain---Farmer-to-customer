import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
});

const authService = {
  setToken(token) {
    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      delete api.defaults.headers.common.Authorization;
    }
  },

  clearToken() {
    delete api.defaults.headers.common.Authorization;
  },

  register(payload) {
    return api.post("/auth/register", payload);
  },

  login(payload) {
    return api.post("/auth/login", payload);
  },

  getProfile() {
    return api.get("/auth/profile");
  },
};

export default authService;
