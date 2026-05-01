import axios from "axios";
import { API_BASE_URL } from "../config/api";

let csrfToken = null;

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

/**
 * Fetch a fresh CSRF token from the server
 */
export async function fetchCsrfToken() {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/csrf-token`, {
      withCredentials: true,
    });
    csrfToken = response.data.csrfToken;
    return csrfToken;
  } catch (error) {
    console.error("Failed to fetch CSRF token", error);
    return null;
  }
}

// Request interceptor to inject CSRF token
api.interceptors.request.use(
  async (config) => {
    const method = config.method?.toUpperCase();

    // Only inject for state-changing methods
    if (["POST", "PUT", "DELETE", "PATCH"].includes(method)) {
      if (!csrfToken) {
        await fetchCsrfToken();
      }
      if (csrfToken) {
        config.headers["X-CSRF-Token"] = csrfToken;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor to handle expired CSRF or auth errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    // If we get a 403 (likely CSRF failure) and haven't retried yet
    if (error.response?.status === 403 && !originalRequest._retry) {
      originalRequest._retry = true;
      await fetchCsrfToken();
      if (csrfToken) {
        originalRequest.headers["X-CSRF-Token"] = csrfToken;
        return api(originalRequest);
      }
    }
    return Promise.reject(error);
  },
);

export default api;
