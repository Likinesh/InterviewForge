import axios from "axios";

const api = axios.create(
  {
    baseURL: "http://localhost:3000/api/auth",
  },
  { withCredentials: true },
);

function getErrorMessage(error, fallback) {
  return error?.response?.data?.message || fallback;
}

export async function registerUser({ username, email, password }) {
  try {
    const response = await api.post("register", { username, email, password });
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Registration failed."));
  }
}

export async function loginUser({ email, password }) {
  try {
    const response = await api.post("login", { email, password });
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Login failed."));
  }
}

export async function logoutUser() {
  try {
    const response = await api.post("logout", {});
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Logout failed."));
  }
}

export async function getProfile() {
  try {
    const response = await api.get("get-me");
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Unable to fetch profile."));
  }
}
