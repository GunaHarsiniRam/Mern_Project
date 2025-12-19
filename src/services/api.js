import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (userData) => api.put('/auth/profile', userData),
};

// Jobs API
export const jobsAPI = {
  getAllJobs: (params) => api.get('/jobs', { params }),
  getJobById: (id) => api.get(`/jobs/${id}`),
  getRecommendedJobs: (params) => api.get('/jobs/recommended', { params }),
  createJob: (jobData) => api.post('/jobs', jobData),
  updateJob: (id, jobData) => api.put(`/jobs/${id}`, jobData),
  deleteJob: (id) => api.delete(`/jobs/${id}`),
  applyToJob: (id) => api.post(`/jobs/${id}/apply`),
};

// Resume API
export const resumeAPI = {
  getMyResume: () => api.get('/resumes/me'),
  createOrUpdateResume: (resumeData) => api.post('/resumes', resumeData),
  toggleVisibility: () => api.patch('/resumes/visibility'),
  deleteResume: () => api.delete('/resumes'),
};

// Companies API
export const companiesAPI = {
  getAllCompanies: (params) => api.get('/companies', { params }),
  getCompanyById: (id) => api.get(`/companies/${id}`),
  getAccessibilityStats: () => api.get('/companies/stats'),
  addReview: (id, reviewData) => api.post(`/companies/${id}/reviews`, reviewData),
  getReviews: (id) => api.get(`/companies/${id}/reviews`),
};

// Admin API
export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getAllUsers: (params) => api.get('/admin/users', { params }),
  updateUserRole: (id, role) => api.put(`/admin/users/${id}/role`, { role }),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getAllJobs: (params) => api.get('/admin/jobs', { params }),
  toggleJobStatus: (id) => api.patch(`/admin/jobs/${id}/toggle-status`),
};

export default api;