import axios from "axios";

import { getToken, removeToken } from "./tokenService";

const apiUrl = axios.create({
  baseURL: "http://localhost:5000/api", // change this
});

// Request interceptor → attach token
apiUrl.interceptors.request.use(
  (config) => {
    const token = getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }else{
        window.location.href = "/";
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor → handle auth error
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
