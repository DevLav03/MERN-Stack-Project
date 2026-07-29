import axios from "axios";
import { getToken, removeToken } from "./tokenService";

const apiUrl = axios.create({
  baseURL: "http://localhost:5000/api",
});

apiUrl.interceptors.request.use(
  (config) => {
    const token = getToken();

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`,
      config.headers["Cache-Control"] = "no-cache";
    }

    return config;
  },
  (error) => Promise.reject(error)
);

apiUrl.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      removeToken();
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

export default apiUrl;
