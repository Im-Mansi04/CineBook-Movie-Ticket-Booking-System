import axios from 'axios';
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', timeout: 15000 });
api.interceptors.request.use(config => {
  const token = localStorage.getItem('cinebook_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
api.interceptors.response.use(response => response, error => {
  const message = error.response?.data?.message || (error.code === 'ERR_NETWORK' ? 'Cannot reach the server. Check that the backend is running.' : 'Something went wrong.');
  return Promise.reject(new Error(message));
});
export default api;
