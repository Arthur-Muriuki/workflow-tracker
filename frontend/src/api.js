import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const applicationService = {
  list: () => api.get('/applications'),
  get: (id) => api.get(`/applications/${id}`),
  create: (data) => api.post('/applications', data),
  update: (id, data) => api.patch(`/applications/${id}`, data),
  submit: (id) => api.post(`/applications/${id}/submit`),
  startReview: (id) => api.post(`/applications/${id}/start-review`),
  recordDecision: (id, data) => api.post(`/applications/${id}/decision`, data),
};

export default api;