import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  register: (data: { email: string; password: string; name: string }) =>
    apiClient.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    apiClient.post('/auth/login', data),
};

// CV endpoints
export const cvAPI = {
  upload: (formData: FormData) =>
    apiClient.post('/cv/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getById: (id: string) => apiClient.get(`/cv/${id}`),
  getAll: () => apiClient.get('/cv'),
  delete: (id: string) => apiClient.delete(`/cv/${id}`),
};

// Analysis endpoints
export const analysisAPI = {
  analyze: (cvId: string) => apiClient.post(`/analysis/analyze/${cvId}`),
  getById: (id: string) => apiClient.get(`/analysis/${id}`),
  getByCvId: (cvId: string) => apiClient.get(`/analysis/cv/${cvId}`),
};

// Job posting endpoints
export const jobAPI = {
  create: (data: { title: string; description: string; requirements: string[] }) =>
    apiClient.post('/jobs', data),
  getAll: () => apiClient.get('/jobs'),
  getById: (id: string) => apiClient.get(`/jobs/${id}`),
  match: (data: { cvId: string; jobId: string }) =>
    apiClient.post('/jobs/match', data),
};

export default apiClient;

