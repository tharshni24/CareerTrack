import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

export const getErrorMessage = (error) =>
  error.response?.data?.message || 'Cannot reach the server. Check that the backend is running.';

export default api;
