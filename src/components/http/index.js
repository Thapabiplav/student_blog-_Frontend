import axios from "axios";

export const API = axios.create({
  baseURL: "http://localhost:4000",
});

export const apiAuth = axios.create({
  baseURL: "http://localhost:4000",
});

// Add interceptor to always read latest token from localStorage
apiAuth.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // get current token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    delete config.headers.Authorization;
  }
  return config;
});
