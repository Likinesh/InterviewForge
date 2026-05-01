import api from "../../../services/api";

export const getStats = async () => {
  const response = await api.get("/api/admin/stats");
  return response.data;
};

export const getUsers = async (page = 1, limit = 20) => {
  const response = await api.get(`/api/admin/users?page=${page}&limit=${limit}`);
  return response.data;
};

export const getRecentReports = async (limit = 20) => {
  const response = await api.get(`/api/admin/reports?limit=${limit}`);
  return response.data;
};

export const deleteUser = async (userId) => {
  const response = await api.delete(`/api/admin/users/${userId}`);
  return response.data;
};

export const getErrorLogs = async (limit = 50) => {
  const response = await api.get(`/api/admin/errors?limit=${limit}`);
  return response.data;
};

export const getRequestAnalytics = async () => {
  const response = await api.get("/api/admin/analytics");
  return response.data;
};
